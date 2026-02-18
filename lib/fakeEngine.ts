export async function runBattle() {
  await new Promise((r) => setTimeout(r, 2000));

  const systems = ["vedic", "arabic"];
  const winner = systems[Math.floor(Math.random() * systems.length)];

  return {
    winner,
    time1: (Math.random() * 0.3).toFixed(4),
    time2: (Math.random() * 0.3).toFixed(4),
  };
}
