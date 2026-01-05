import { pool } from "./postgres";

export async function createJob(videoId: string) {
  await pool.query(
    `
    INSERT INTO videos (id, status)
    VALUES ($1, $2)
    `,
    [videoId, "uploaded"]
  );

  await pool.query(
    `
    INSERT INTO processing_status (video_id, stage, progress, message)
    VALUES ($1, $2, $3, $4)
    `,
    [videoId, "uploaded", 0, "Upload completed"]
  );
}

export async function updateJobStatus(
  videoId: string,
  stage: string,
  progress: number,
  message?: string
) {
  await pool.query(
    `
    UPDATE processing_status
    SET stage = $2,
        progress = $3,
        message = $4,
        updated_at = NOW()
    WHERE video_id = $1
    `,
    [videoId, stage, progress, message || null]
  );

  await pool.query(
    `
    UPDATE videos
    SET status = $2,
        updated_at = NOW()
    WHERE id = $1
    `,
    [videoId, stage]
  );
}

export async function getJobStatus(videoId: string) {
  const res = await pool.query(
    `
    SELECT stage, progress, message, updated_at
    FROM processing_status
    WHERE video_id = $1
    `,
    [videoId]
  );

  return res.rows[0];
}
