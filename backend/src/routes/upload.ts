import { FastifyInstance } from "fastify";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";
import { ensureDir } from "../utils/fs";
import { createJob } from "../db/jobs";


export async function uploadRoutes(app: FastifyInstance) {
  app.post("/upload", async (request, reply) => {
    const videoId = uuid();

    const uploadBasePath = path.join(
      process.cwd(),
      "uploads",
      videoId
    );

    const bRollsPath = path.join(uploadBasePath, "b_rolls");

    ensureDir(uploadBasePath);
    ensureDir(bRollsPath);

    const parts = request.parts();

    let aRollSaved = false;
    let bRollCount = 0;

    for await (const part of parts) {
      if ("file" in part) {
        const { fieldname, filename, file } = part;

        // --- A-Roll ---
        if (fieldname === "a_roll") {
          const aRollPath = path.join(uploadBasePath, "a_roll.mp4");
          await pumpStreamToFile(file, aRollPath);
          aRollSaved = true;
        }

        // --- B-Rolls ---
        if (fieldname === "b_rolls") {
          const bRollPath = path.join(
            bRollsPath,
            `broll_${bRollCount + 1}.mp4`
          );

          await pumpStreamToFile(file, bRollPath);
          bRollCount++;
        }
      }
    }

    if (!aRollSaved || bRollCount === 0) {
        reply.code(400);
        return {
            error: "A-roll and at least one B-roll are required"
        };
    }

        await createJob(videoId);

        return {
            videoId
        };
  });
}

/**
 * Stream file safely to disk
 */
async function pumpStreamToFile(
  stream: NodeJS.ReadableStream,
  outputPath: string
) {
  return new Promise<void>((resolve, reject) => {
    const writeStream = fs.createWriteStream(outputPath);

    stream.pipe(writeStream);

    stream.on("error", reject);
    writeStream.on("error", reject);
    writeStream.on("finish", resolve);
  });
}
