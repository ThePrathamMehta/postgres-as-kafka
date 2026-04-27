import { pool } from './db';

export async function fetchNextJob() {
  const query = `
    WITH next_job AS (
        SELECT id
        FROM jobs
        WHERE status = 'pending'::job_status
        ORDER BY created_at
        FOR UPDATE SKIP LOCKED
        LIMIT 1
    )
    UPDATE jobs
    SET status = 'processing',
        attempts = attempts + 1
    WHERE id = (SELECT id FROM next_job)
    RETURNING *;
`;
  const result = await pool.query(query);
  return result.rows[0];
}

export async function markCompleted(id: number) {
  await pool.query(
    `
    UPDATE jobs SETS status='completed'::job_status WHERE id= $1
    `,
    [id]
  );
}

export async function markFailed(id: number) {
  await pool.query(
    `
    UPDATE jobs
    SET status = CASE 
        WHEN attempts >= max_attempts THEN 'failed'::job_status
        ELSE 'pending'::job_status
    END
    WHERE id=$1
    `,
    [id]
  );
}
