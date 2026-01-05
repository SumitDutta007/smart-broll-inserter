import { FastifyInstance } from "fastify";
import { getJobStatus } from "../db/jobs";

export async function statusRoutes(app: FastifyInstance) {
  app.get("/status/:videoId", async (request, reply) => {
    const { videoId } = request.params as { videoId: string };

    const status = await getJobStatus(videoId);

    if (!status) {
      reply.code(404);
      return { error: "Job not found" };
    }

    return {
      status: status.stage,
      progress: status.progress,
      message: status.message
    };
  });
}