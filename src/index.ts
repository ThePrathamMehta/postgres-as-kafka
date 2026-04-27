import { worker } from './worker';

const MAX_WORKERS = 5;

export function main() {
  console.log(`starting ${MAX_WORKERS} workers`);
  Promise.all(Array.from({ length: 5 }).map((_, i) => worker(i)));
}

main();
