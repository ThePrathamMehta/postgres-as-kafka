import { fetchNextJob, markCompleted, markFailed } from './queue';

export async function worker(workerId: number) {
  console.log(`worker ${workerId} started `);
  while (true) {
    const job = await fetchNextJob();
    if (!job) {
      console.log(`Worker ${workerId}, No Jobs Waiting...`);
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    console.log(`Worker ${workerId} processing ${job.id}`);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      console.log(`Worker ${workerId} complete job Id ${job.id}`);
      await markCompleted(job.id);
    } catch (e) {
      console.log(`Worker ${workerId} Failed job Id ${job.id}`);
      await markFailed(job.id);
    }
  }
}
