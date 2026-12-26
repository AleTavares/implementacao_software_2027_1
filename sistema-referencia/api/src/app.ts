import express, { type Request, type Response, type NextFunction } from "express";
import type { Pool } from "pg";
import client from "prom-client";
import type { Config } from "./config.ts";
import { log } from "./log.ts";

export type Estado = { desligando: boolean };

export function criarApp(cfg: Config, banco: Pool, estado: Estado = { desligando: false }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "16kb" }));
  // a SPA pode estar em outra origem (CORS_ORIGEM): só ela pode ler as respostas
  app.use((req, res, next) => {
    res.set("Access-Control-Allow-Origin", cfg.corsOrigem);
    res.set("Vary", "Origin");
    if (req.method === "OPTIONS") {
      res.set("Access-Control-Allow-Methods", "GET, POST");
      res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
      return res.sendStatus(204);
    }
    next();
  });

  const registro = new client.Registry();
  client.collectDefaultMetrics({ register: registro });
  const requisicoes = new client.Counter({
    name: "http_requests_total", help: "Requisições HTTP",
    labelNames: ["metodo", "rota", "codigo"], registers: [registro],
  });
  const duracao = new client.Histogram({
    name: "http_request_duration_seconds", help: "Duração das requisições HTTP",
    labelNames: ["metodo", "rota"], buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5],
    registers: [registro],
  });
  new client.Gauge({ name: "app_info", help: "Versão em execução", labelNames: ["versao", "ambiente"], registers: [registro] })
    .set({ versao: cfg.versao, ambiente: cfg.ambiente }, 1);

  app.use((req, res, next) => {
    const fim = duracao.startTimer();
    res.on("finish", () => {
      const rota = req.route?.path ? `${req.baseUrl}${req.route.path}` : "desconhecida";
      requisicoes.inc({ metodo: req.method, rota, codigo: res.statusCode });
      fim({ metodo: req.method, rota });
    });
    next();
  });

  // liveness: o processo responde. NÃO consulta o banco: banco fora não é motivo para reiniciar a API
  app.get("/health", (_req, res) => {
    res.json({ status: "ok", versao: cfg.versao, ambiente: cfg.ambiente });
  });

  // readiness: pode receber tráfego? Não, se está desligando ou se o banco não responde
  app.get("/ready", async (_req, res) => {
    if (estado.desligando) return res.status(503).json({ status: "desligando" });
    try {
      await banco.query("SELECT 1");
      res.json({ status: "pronto" });
    } catch {
      res.status(503).json({ status: "sem banco" });
    }
  });

  app.get("/metrics", async (_req, res) => {
    res.set("Content-Type", registro.contentType).send(await registro.metrics());
  });

  // botões de laboratório: só afetam as rotas de negócio, nunca /health, /ready e /metrics
  app.use("/avisos", async (_req, res, next) => {
    if (cfg.simularLatenciaMs) await new Promise((ok) => setTimeout(ok, cfg.simularLatenciaMs));
    if (cfg.simularErroPct && Math.random() * 100 < cfg.simularErroPct) {
      return res.status(500).json({ erro: "falha simulada (SIMULAR_ERRO_PCT)" });
    }
    next();
  });

  app.get("/avisos", async (_req, res) => {
    const { rows } = await banco.query(
      "SELECT id, titulo, texto, criado_em FROM avisos ORDER BY criado_em DESC LIMIT 50",
    );
    res.json({ total: rows.length, avisos: rows });
  });

  app.get("/avisos/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ erro: "id inválido" });
    const { rows } = await banco.query("SELECT id, titulo, texto, criado_em FROM avisos WHERE id = $1", [id]);
    if (!rows.length) return res.status(404).json({ erro: "aviso não encontrado" });
    res.json(rows[0]);
  });

  app.post("/avisos", async (req, res) => {
    const tokens = [cfg.adminToken, cfg.adminTokenAnterior].filter(Boolean).map((t) => `Bearer ${t}`);
    if (!tokens.includes(req.get("authorization") ?? "")) return res.status(401).json({ erro: "não autorizado" });
    const { titulo, texto } = req.body ?? {};
    if (typeof titulo !== "string" || !titulo.trim() || titulo.length > 120 || typeof texto !== "string" || texto.length > 2000) {
      return res.status(400).json({ erro: "titulo (até 120) e texto (até 2000) são obrigatórios" });
    }
    const { rows } = await banco.query(
      "INSERT INTO avisos (titulo, texto) VALUES ($1, $2) RETURNING id, titulo, texto, criado_em",
      [titulo.trim(), texto],
    );
    res.status(201).json(rows[0]);
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    log("error", "erro na requisição", { erro: err.message });
    res.status(500).json({ erro: "erro interno" });
  });

  return app;
}
