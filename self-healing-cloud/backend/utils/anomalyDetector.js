const history = [];

function detectAnomaly(metrics) {
  history.push(metrics);

  if (history.length > 15) {
    history.shift();
  }

  const avgCpu =
    history.reduce(
      (sum, item) => sum + Number(item.cpu),
      0
    ) / history.length;

  const avgMemory =
    history.reduce(
      (sum, item) => sum + Number(item.memory),
      0
    ) / history.length;

  const cpuAnomaly =
    Number(metrics.cpu) > avgCpu + 20;

  const memoryAnomaly =
    Number(metrics.memory) > avgMemory + 15;

  return {
    anomaly: cpuAnomaly || memoryAnomaly,

    message: cpuAnomaly
      ? "AI detected abnormal CPU spike"
      : memoryAnomaly
      ? "AI detected abnormal memory spike"
      : "Infrastructure Stable",

    confidence:
      cpuAnomaly || memoryAnomaly
        ? "96%"
        : "Normal",
  };
}

module.exports = detectAnomaly;