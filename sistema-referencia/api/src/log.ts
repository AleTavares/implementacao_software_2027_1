// Logs em JSON na saída padrão (12-Factor, fator XI): quem coleta é a plataforma.
export function log(nivel: "info" | "warn" | "error", msg: string, extra: Record<string, unknown> = {}) {
  console.log(JSON.stringify({ hora: new Date().toISOString(), nivel, msg, ...extra }));
}
