import { buildApp } from "./app";
import { env } from "./config/env";

async function startServer() {
  const app = buildApp();

  try {
    const address = await app.listen({
      port: Number(env.port),
      host: "0.0.0.0"
    });

    console.log(`🚀 Backend running at ${address}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

startServer();
