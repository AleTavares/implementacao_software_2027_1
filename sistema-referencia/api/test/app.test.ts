import { describe, it, expect } from "vitest";
import request from "supertest";
import type { Pool } from "pg";
import { criarApp } from "../src/app.ts";
import { lerConfig } from "../src/config.ts";

const cfg = lerConfig({ DATABASE_URL: "postgres://x@y/z", ADMIN_TOKEN: "t".repeat(32), VERSAO: "1.2.3" });
const bancoFalso = (linhas: unknown[] = [], falha = false) =>
  ({ query: async () => { if (falha) throw new Error("fora"); return { rows: linhas }; } }) as unknown as Pool;

describe("quadro-api", () => {
  it("/health responde a versão sem consultar o banco", async () => {
    const r = await request(criarApp(cfg, bancoFalso([], true))).get("/health");
    expect(r.status).toBe(200);
    expect(r.body.versao).toBe("1.2.3");
  });
  it("/ready é 503 sem banco e quando está desligando", async () => {
    expect((await request(criarApp(cfg, bancoFalso([], true))).get("/ready")).status).toBe(503);
    expect((await request(criarApp(cfg, bancoFalso(), { desligando: true })).get("/ready")).status).toBe(503);
    expect((await request(criarApp(cfg, bancoFalso())).get("/ready")).status).toBe(200);
  });
  it("POST /avisos exige o token", async () => {
    const app = criarApp(cfg, bancoFalso([{ id: 1 }]));
    expect((await request(app).post("/avisos").send({ titulo: "a", texto: "b" })).status).toBe(401);
    const ok = await request(app).post("/avisos").set("authorization", `Bearer ${"t".repeat(32)}`).send({ titulo: "a", texto: "b" });
    expect(ok.status).toBe(201);
  });
  it("aceita o token anterior durante a rotação", async () => {
    const c = lerConfig({ DATABASE_URL: "postgres://x@y/z", ADMIN_TOKEN: "n".repeat(32), ADMIN_TOKEN_ANTERIOR: "v".repeat(32) });
    const app = criarApp(c, bancoFalso([{ id: 1 }]));
    const r = await request(app).post("/avisos").set("authorization", `Bearer ${"v".repeat(32)}`).send({ titulo: "a", texto: "b" });
    expect(r.status).toBe(201);
  });
  it("SIMULAR_ERRO_PCT=100 quebra só as rotas de negócio", async () => {
    const c = lerConfig({ DATABASE_URL: "postgres://x@y/z", ADMIN_TOKEN: "t".repeat(32), SIMULAR_ERRO_PCT: "100" });
    const app = criarApp(c, bancoFalso());
    expect((await request(app).get("/avisos")).status).toBe(500);
    expect((await request(app).get("/health")).status).toBe(200);
  });
  it("recusa configuração sem segredo ou com segredo curto", () => {
    expect(() => lerConfig({ DATABASE_URL: "postgres://x@y/z" })).toThrow(/ADMIN_TOKEN/);
    expect(() => lerConfig({ DATABASE_URL: "postgres://x@y/z", ADMIN_TOKEN: "curto" })).toThrow(/32/);
  });
  it("/metrics expõe as requisições", async () => {
    const app = criarApp(cfg, bancoFalso());
    await request(app).get("/health");
    const r = await request(app).get("/metrics");
    expect(r.text).toContain('http_requests_total{metodo="GET",rota="/health",codigo="200"} 1');
  });
});
