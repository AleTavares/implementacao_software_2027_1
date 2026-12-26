import pg from "pg";
import { lerConfig } from "./config.ts";
import { criarApp, type Estado } from "./app.ts";
import { log } from "./log.ts";

const cfg = lerConfig();
const banco = new pg.Pool({
  connectionString: cfg.databaseUrl,
  ssl: cfg.databaseSsl ? { rejectUnauthorized: true } : undefined,
  max: 10,
  // sem limite, uma conexão com o banco fora do ar espera PARA SEMPRE: o /ready trava em vez de responder 503
  connectionTimeoutMillis: 2000,
});
// Sem este tratador, o banco derrubar uma conexão ociosa (reinício, failover) DERRUBA o processo inteiro.
// Com ele, a API continua viva e o /ready responde 503 até o banco voltar.
banco.on("error", (err) => log("warn", "conexão com o banco perdida", { erro: err.message }));
const estado: Estado = { desligando: false };
const servidor = criarApp(cfg, banco, estado).listen(cfg.porta, () => {
  log("info", "no ar", { porta: cfg.porta, versao: cfg.versao, ambiente: cfg.ambiente });
});
// manter conexões ociosas por menos tempo que o proxy na frente evita 502 na troca de versões
servidor.keepAliveTimeout = 65_000;

// Desligamento gracioso: a plataforma manda SIGTERM antes de matar o processo.
// 1) para de dizer "pronto" (o balanceador tira esta instância da rotação)
// 2) espera a drenagem: as requisições em andamento terminam
// 3) fecha o servidor HTTP e o pool do banco
async function desligar(sinal: string) {
  if (estado.desligando) return;
  estado.desligando = true;
  log("info", "desligando", { sinal, drenagemMs: cfg.drenagemMs });
  await new Promise((ok) => setTimeout(ok, cfg.drenagemMs));
  servidor.close(async () => {
    await banco.end();
    log("info", "desligado");
    process.exit(0);
  });
  servidor.closeIdleConnections();
  setTimeout(() => process.exit(1), 10_000).unref();
}
process.on("SIGTERM", () => void desligar("SIGTERM"));
process.on("SIGINT", () => void desligar("SIGINT"));
