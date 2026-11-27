import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import { createClient } from "redis";

const app = Fastify({ logger: true, bodyLimit: 10 * 1024 * 1024 });
const port = Number(process.env.API_PORT ?? 4000);
const redis = createClient({ url: process.env.REDIS_URL ?? "redis://localhost:6379" });
redis.on("error", (error) => app.log.error({ err: error }, "Redis connection error"));

await app.register(cors, {
  origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  credentials: true
});

app.get("/health", async () => ({ service: "sonnet-api", status: "ok", timestamp: new Date().toISOString() }));

app.get("/ready", async (_request, reply) => {
  const checks: Record<string, string> = { api: "ok", redis: "not-connected" };
  try {
    if (!redis.isOpen) await redis.connect();
    checks.redis = (await redis.ping()) === "PONG" ? "ok" : "error";
  } catch {
    checks.redis = "error";
  }
  const ready = Object.values(checks).every((value) => value === "ok");
  return reply.code(ready ? 200 : 503).send({ status: ready ? "ready" : "not-ready", checks });
});

app.get("/api/v1", async () => ({
  name: "Sonnet",
  version: "0.1.0",
  message: "Sonnet API foundation. Feature endpoints will be added in later milestones."
}));

app.addHook("onClose", async () => {
  if (redis.isOpen) await redis.quit();
});

try {
  await app.listen({ port, host: "0.0.0.0" });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
