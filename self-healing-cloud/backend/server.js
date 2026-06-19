const express = require("express");
const cors = require("cors");
const si = require("systeminformation");
const os = require("os");
const authRoutes = require("./routes/auth");
const detectAnomaly = require("./utils/anomalyDetector");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

/* ======================================
   REAL SYSTEM METRICS
====================================== */

app.get("/api/metrics", async (req, res) => {
  try {
    /* CPU */
    const cpuLoad = await si.currentLoad();

    /* MEMORY */
    const memory = await si.mem();

    /* DISK */
    const disks = await si.fsSize();

    /* NETWORK */
    const network = await si.networkStats();

    /* OS INFO */
    const osInfo = await si.osInfo();

    /* PROCESSES */
    const processData = await si.processes();

    /* SERVICES */
    const metrics = {
      cpuUsage: Number(
        cpuLoad.currentLoad.toFixed(1)
      ),

      ramUsage: Number(
        (
          (memory.used / memory.total) *
          100
        ).toFixed(1)
      ),

      ramUsedGB: Number(
        (
          memory.used /
          1024 /
          1024 /
          1024
        ).toFixed(2)
      ),

      ramTotalGB: Number(
        (
          memory.total /
          1024 /
          1024 /
          1024
        ).toFixed(2)
      ),

      diskUsage: disks[0]
        ? Number(disks[0].use.toFixed(1))
        : 0,

      diskUsedGB: disks[0]
        ? Number(
            (
              disks[0].used /
              1024 /
              1024 /
              1024
            ).toFixed(2)
          )
        : 0,

      diskTotalGB: disks[0]
        ? Number(
            (
              disks[0].size /
              1024 /
              1024 /
              1024
            ).toFixed(2)
          )
        : 0,

      networkDownloadMB:
        network[0]
          ? Number(
              (
                network[0].rx_sec /
                1024 /
                1024
              ).toFixed(2)
            )
          : 0,

      networkUploadMB:
        network[0]
          ? Number(
              (
                network[0].tx_sec /
                1024 /
                1024
              ).toFixed(2)
            )
          : 0,

      hostname: os.hostname(),

      platform: osInfo.platform,

      os: osInfo.distro,

      kernel: osInfo.kernel,
uptimeHours: Math.floor(os.uptime() / 3600),
      totalProcesses: processData.all,

      runningProcesses:
        processData.running,

      blockedProcesses:
        processData.blocked,


    };

    /* AI ANALYSIS */
    const aiResult =
      detectAnomaly(metrics);

    res.json({
      ...metrics,
      aiResult,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error:
        "Failed to fetch system metrics",
    });
  }
});

/* ======================================
   TOP RUNNING PROCESSES
====================================== */

app.get("/api/services", async (req, res) => {
  try {
    const processData = await si.processes();

    const formatted = processData.list
      .sort((a, b) => b.cpu - a.cpu)
      .map((p) => ({
        name: p.name,

        pid: p.pid,

        running: true,

        cpu: Number(p.cpu.toFixed(1)),

        memory: Number(p.mem.toFixed(1)),

        uptime: `${Math.floor((p.elapsed || 0) / 3600)} Hours`,

        region: os.hostname(),

        status:
          p.cpu > 70
            ? "Critical"
            : p.cpu > 40
            ? "Warning"
            : "Healthy",
      }));

    res.json(formatted);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: "Failed to fetch services",
    });
  }
});

/* ======================================
   SYSTEM SERVICES
====================================== */
app.get("/api/services", async (req, res) => {
  try {
    const processData = await si.processes();

    const formatted = processData.list
      .sort((a, b) => b.cpu - a.cpu)
      .map((p) => ({
        name: p.name,

        pid: p.pid,

        running: true,

        cpu: Number(p.cpu.toFixed(1)),

        memory: Number(p.mem.toFixed(1)),

uptimeHours: Math.floor(os.uptime() / 3600),
        region: os.hostname(),

        status:
          p.cpu > 70
            ? "Critical"
            : p.cpu > 40
            ? "Warning"
            : "Healthy",
      }));

    res.json(formatted);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: "Failed to fetch services",
    });
  }
});


/* ======================================
   STATUS
====================================== */

app.get("/api/status", (req, res) => {
  res.json({
    status: "Backend Connected",
  });
});

/* ======================================
   START SERVER
====================================== */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});