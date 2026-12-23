export interface AppConfig {
  port: number;
  databaseUrl: string;
  redisUrl: string;
  corsOrigin: string;
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export default (): { app: AppConfig } => ({
  app: {
    port: Number(process.env.PORT) || 3001,
    databaseUrl: required("DATABASE_URL"),
    redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
    corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  },
});
