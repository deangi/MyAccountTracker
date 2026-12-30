// Remember requests made after the active pass took its queue snapshot.
export function createSyncRunner(pass) {
  let running = false;
  let requested = false;
  return async function run() {
    requested = true;
    if (running) return;
    running = true;
    try {
      while (requested) {
        requested = false;
        await pass();
      }
    } finally {
      running = false;
    }
  };
}
