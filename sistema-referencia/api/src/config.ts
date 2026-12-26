// Toda a configuração vem do ambiente (12-Factor, fator III). Nada de segredo no código ou na imagem.
export type Config = {
  porta: number;
  ambiente: string;
  versao: string;
  databaseUrl: string;
  databaseSsl: boolean;
  adminToken: string;
  adminTokenAnterior?: string;
  drenagemMs: number;
  corsOrigem: string;
  simularErroPct: number;
  simularLatenciaMs: number;
};

export function lerConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const faltando = ["DATABASE_URL", "ADMIN_TOKEN"].filter((k) => !env[k]);
  if (faltando.length) throw new Error(`configuração faltando: ${faltando.join(", ")}`);
  if (env.ADMIN_TOKEN!.length < 32) throw new Error("ADMIN_TOKEN precisa de pelo menos 32 caracteres");
  return {
    porta: Number(env.PORT ?? 3000),
    ambiente: env.APP_ENV ?? "desenvolvimento",
    versao: env.VERSAO ?? "dev",
    databaseUrl: env.DATABASE_URL!,
    databaseSsl: env.DATABASE_SSL === "true",
    adminToken: env.ADMIN_TOKEN!,
    // durante a rotação do segredo, o valor anterior continua aceito (Aula 04)
    adminTokenAnterior: env.ADMIN_TOKEN_ANTERIOR || undefined,
    drenagemMs: Number(env.DRENAGEM_MS ?? 5000),
    corsOrigem: env.CORS_ORIGEM ?? "http://localhost:8080",
    // "botões de laboratório": fabricam uma release ruim sem mudar código (Aulas 09 e 14). Em produção, 0.
    simularErroPct: Number(env.SIMULAR_ERRO_PCT ?? 0),
    simularLatenciaMs: Number(env.SIMULAR_LATENCIA_MS ?? 0),
  };
}
