import Fastify from "fastify";
import multipart from "fastify-multipart";
import { healthRoutes } from "./routes/health";
import { uploadRoutes } from "./routes/upload";
import { statusRoutes } from "./routes/status";

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.register(multipart);
  app.register(healthRoutes);
  app.register(uploadRoutes);
  app.register(statusRoutes);

  return app;
}
