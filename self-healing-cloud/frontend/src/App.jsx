import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";
Notification.requestPermission();
import {
  LayoutDashboard,
  Server,
  AlertTriangle,
  Activity,
  BrainCircuit,
  Bell,
  Search,
  Moon,
  Sun,
  Shield,
  Cpu,
  Database,
  Wifi,
  RefreshCcw,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  BarChart3,
  LogOut,
  Lock,
  User,
  Globe,
  Clock3,
  TrendingUp,
  Zap,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

/* ---------------- DATA ---------------- */

const initialChartData = [];


const COLORS = ["#22c55e", "#facc15", "#ef4444"];

/* ---------------- LOGIN PAGE ---------------- */

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      toast.success("Login Successful");
      setIsLoggedIn(true);
    } else {
      toast.error("Enter Email & Password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020817] text-white p-6">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md bg-[#081028]/90 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-6 shadow-2xl"
      >
        <h1 className="text-4xl font-black text-cyan-400 text-center mb-2">
          CloudHeal AI
        </h1>

        <p className="text-center text-slate-400 mb-6 text-sm">
          Enterprise Cloud Monitoring
        </p>

        <div className="space-y-4">
          <div className="bg-slate-900 rounded-2xl px-4 py-3 flex items-center gap-3 border border-slate-700">
            <User className="text-cyan-400" size={20} />

            <input
              type="email"
              placeholder="Enter Email"
              className="bg-transparent outline-none w-full text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="bg-slate-900 rounded-2xl px-4 py-3 flex items-center gap-3 border border-slate-700">
            <Lock className="text-cyan-400" size={20} />

            <input
              type="password"
              placeholder="Enter Password"
              className="bg-transparent outline-none w-full text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-cyan-500 hover:bg-cyan-400 transition-all py-3 rounded-2xl font-bold text-black text-base"
          >
            Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------------- MAIN APP ---------------- */

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [chartData, setChartData] = useState(initialChartData);
  const [apiStatus, setApiStatus] = useState("Connecting...");
  const [systemMetrics, setSystemMetrics] = useState({
  cpuUsage: 0,
  ramUsage: 0,
  diskUsage: 0,
  networkDownloadMB: 0,
  uptimeHours: 0,
  hostname: "",
});
const [services, setServices] = useState({
  total: 0,
  healthy: 0,
  warning: 0,
  critical: 0,
});
const [servicesData, setServicesData] = useState([]);
  const [time, setTime] = useState("");
  const [aiInsights, setAiInsights] = useState({
  anomaly: false,
  message: "",
  confidence: "",
});
  const [logs, setLogs] = useState([
    "[INFO] Kubernetes Pod Started",
    "[SUCCESS] Auto healing completed",
    "[WARNING] CPU threshold exceeded",
  ]);
const pieData = [
  { name: "Healthy", value: services.healthy },
  { name: "Warnings", value: services.warning },
  { name: "Critical", value: services.critical },
];
  useEffect(() => {

  axios
    .get("http://localhost:5000/api/status")
    .then(() => setApiStatus("Backend Connected"))
    .catch(() => setApiStatus("Backend Offline"));

  const fetchMetrics = async () => {
  try {

    // SYSTEM METRICS
    const res = await axios.get(
      "http://localhost:5000/api/metrics"
    );

    setSystemMetrics(res.data);
    setAiInsights(res.data.aiResult);
    if (
  res.data.aiResult.anomaly &&
  Notification.permission === "granted"
) {
  new Notification("CloudHeal AI Alert", {
    body: res.data.aiResult.message,
  });

  toast.error(res.data.aiResult.message);
}
setChartData((prev) => [
  ...prev.slice(-9),
  {
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),

    cpu: Number(res.data.cpuUsage),

memory: Number(res.data.ramUsage),
  },
]);
    // SERVICE COUNTS
   const serviceRes = await axios.get("http://localhost:5000/api/services");

const allServices = serviceRes.data;

const healthy = allServices.filter((s) => s.status === "Healthy").length;
const warning = allServices.filter((s) => s.status === "Warning").length;
const critical = allServices.filter((s) => s.status === "Critical").length;

setServices({
  total: allServices.length,
  healthy,
  warning,
  critical,
});

setServicesData(allServices);

    setServicesData(processRes.data);

  } catch (error) {
    console.log(error);
  }
};

  fetchMetrics();

  const metricsInterval = setInterval(fetchMetrics, 3000);

  toast.success("AI Monitoring Started");

  const interval = setInterval(() => {

    setTime(
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );

    setLogs((prev) => [
      `[INFO] AI scanned infrastructure at ${new Date().toLocaleTimeString()}`,
      ...prev.slice(0, 6),
    ]);

  }, 3000);

  return () => {
    clearInterval(interval);
    clearInterval(metricsInterval);
  };

}, []);

  const filteredServices = useMemo(() => {
  return servicesData.filter((service) =>
    service.name.toLowerCase().includes(search.toLowerCase())
  );
}, [search, servicesData]);

  const menuClass = (menu) =>
    `flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-300 text-sm ${
      activeMenu === menu
        ? "bg-cyan-500/10 text-cyan-400"
        : "text-white hover:bg-cyan-500/10 hover:text-cyan-400"
    }`;

  const cardClass =
    "bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-4 shadow-[0_0_25px_rgba(0,255,255,0.08)]";

  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div
      className={`flex min-h-screen relative overflow-hidden ${
        darkMode
          ? "bg-[#020817] text-white"
          : "bg-slate-100 text-black"
      }`}
    >
      <Toaster />

      {/* BACKGROUND EFFECTS */}

      <div className="fixed top-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* SIDEBAR */}

      <div
        className={`${
          sidebarOpen ? "w-56" : "w-20"
        } bg-[#081028] border-r border-slate-800 p-4 transition-all duration-300 z-10`}
      >
        <div className="flex items-center justify-between mb-8">
          {sidebarOpen && (
            <h1 className="text-2xl font-black text-cyan-400">
              CloudHeal AI
            </h1>
          )}

          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? (
              <X className="text-cyan-400" size={20} />
            ) : (
              <Menu className="text-cyan-400" size={20} />
            )}
          </button>
        </div>

        <div className="space-y-2">
          <div
            className={menuClass("Dashboard")}
            onClick={() => setActiveMenu("Dashboard")}
          >
            <LayoutDashboard size={20} />
            {sidebarOpen && <span>Dashboard</span>}
          </div>

          <div
            className={menuClass("Services")}
            onClick={() => setActiveMenu("Services")}
          >
            <Server size={20} />
            {sidebarOpen && <span>Services</span>}
          </div>

          <div
            className={menuClass("Monitoring")}
            onClick={() => setActiveMenu("Monitoring")}
          >
            <Activity size={20} />
            {sidebarOpen && <span>Monitoring</span>}
          </div>

          <div
            className={menuClass("Alerts")}
            onClick={() => setActiveMenu("Alerts")}
          >
            <AlertTriangle size={20} />
            {sidebarOpen && <span>Alerts</span>}
          </div>

          <div
            className={menuClass("AI Insights")}
            onClick={() => setActiveMenu("AI Insights")}
          >
            <BrainCircuit size={20} />
            {sidebarOpen && <span>AI Insights</span>}
          </div>

          <div
            className={menuClass("Analytics")}
            onClick={() => setActiveMenu("Analytics")}
          >
            <BarChart3 size={20} />
            {sidebarOpen && <span>Analytics</span>}
          </div>

          <div
            className="flex items-center gap-3 p-3 rounded-2xl cursor-pointer text-red-400 hover:bg-red-500/10 mt-8 text-sm"
            onClick={() => setIsLoggedIn(false)}
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </div>
        </div>
      </div>

      {/* MAIN */}

      <div className="flex-1 p-5 overflow-y-auto z-10">
        {/* NAVBAR */}

        <div className="flex justify-between items-center mb-6 relative">
          <div>
            <h1 className="text-4xl font-black text-cyan-300 leading-tight">
              AI Self-Healing Cloud Infrastructure
            </h1>

            <p className="text-slate-400 mt-2 text-base">
              Monitor. Predict. Heal. Automatically.
            </p>

            <h2 className="text-cyan-400 text-2xl font-bold mt-3">
              {time}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-[#081028] border border-slate-700 rounded-2xl px-4 py-2 flex items-center gap-3 w-[240px]">
              <Search className="text-slate-400" size={18} />

              <input
  type="text"
  placeholder="Search Services..."
  className="bg-transparent outline-none w-full text-sm"
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
    setShowSearchResults(true);
  }}
  onFocus={() => setShowSearchResults(true)}
/>
            </div>
{showSearchResults && search && (
  <div className="absolute top-16 right-32 w-[300px] bg-[#081028] border border-cyan-500/20 rounded-2xl shadow-2xl overflow-hidden z-50">
    {filteredServices.length > 0 ? (
      filteredServices.map((service, index) => (
        <div
          key={index}
          onClick={() => {
            setActiveMenu("Services");
            setSearch(service.name);
            setShowSearchResults(false);
          }}
          className="p-4 border-b border-slate-800 hover:bg-cyan-500/10 cursor-pointer transition-all"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-white">
                {service.name}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                {service.region}
              </p>
            </div>

            <div
              className={`text-xs px-2 py-1 rounded-full ${
                service.status === "Critical"
                  ? "bg-red-500/20 text-red-400"
                  : service.status === "Warning"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-green-500/20 text-green-400"
              }`}
            >
              {service.status}
            </div>
          </div>
        </div>
      ))
    ) : (
      <div className="p-4 text-center text-slate-400">
        No services found
      </div>
    )}
  </div>
)}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-[#081028] border border-slate-700 p-2 rounded-2xl"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="bg-[#081028] border border-slate-700 p-2 rounded-2xl relative">
              <Bell className="text-cyan-400" size={18} />

              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* REAL SYSTEM STATUS */}

<div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">

  {/* CPU */}

  <div className={cardClass}>
    <div className="flex items-center gap-3">
      <Cpu className="text-cyan-400" />

      <div>
        <p className="text-slate-400 text-sm">
          CPU Usage
        </p>

        <h1 className="text-2xl font-bold">
          {Number(systemMetrics.cpuUsage).toFixed(2)}%
        </h1>
      </div>
    </div>
  </div>

  {/* MEMORY */}

  <div className={cardClass}>
    <div className="flex items-center gap-3">
      <Database className="text-green-400" />

      <div>
        <p className="text-slate-400 text-sm">
          Memory Usage
        </p>

        <h1 className="text-2xl font-bold">
          {Number(systemMetrics.ramUsage).toFixed(2)}%
        </h1>
      </div>
    </div>
  </div>

  {/* DISK */}

  <div className={cardClass}>
    <div className="flex items-center gap-3">
      <Server className="text-yellow-400" />

      <div>
        <p className="text-slate-400 text-sm">
          Disk Usage
        </p>

        <h1 className="text-2xl font-bold">
          {Number(systemMetrics.diskUsage).toFixed(2)}%
        </h1>
      </div>
    </div>
  </div>

  {/* NETWORK */}

  <div className={cardClass}>
    <div className="flex items-center gap-3">
      <Wifi className="text-purple-400" />

      <div>
        <p className="text-slate-400 text-sm">
          Network Speed
        </p>

        <h1 className="text-2xl font-bold">
          {Number(systemMetrics.networkDownloadMB).toFixed(2)} MB/s
        </h1>
      </div>
    </div>
  </div>

</div>

        {/* API STATUS */}

        <div className="bg-[#081028] border border-cyan-500 rounded-2xl p-3 mb-6">
          <h2 className="text-cyan-400 font-bold text-base">
            API STATUS : {apiStatus}
          </h2>
        </div>
        <div className="bg-[#081028] border border-slate-700 rounded-2xl p-4 mb-6">
  <div className="flex items-center gap-3">
    <Clock3 className="text-cyan-400" />

    <div>
      <p className="text-slate-400 text-sm">
        System Uptime
      </p>

      <h1 className="text-3xl font-bold text-cyan-300">
        {systemMetrics.uptimeHours} Hours
      </h1>
    </div>
  </div>
</div>

        {/* DASHBOARD */}

        {activeMenu === "Dashboard" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              <motion.div whileHover={{ scale: 1.02 }} className={cardClass}>
                <Database className="text-cyan-400 mb-3" size={28} />
                <p className="text-slate-400 text-base">Total Services</p>
                <h1 className="text-4xl font-bold mt-2">{services.total}</h1>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className={cardClass}>
                <CheckCircle2 className="text-green-400 mb-3" size={28} />
                <p className="text-green-400 text-base">Healthy</p>
                <h1 className="text-4xl font-bold mt-2">{services.healthy}</h1>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className={cardClass}>
                <AlertTriangle className="text-yellow-400 mb-3" size={28} />
                <p className="text-yellow-400 text-base">Warnings</p>
                <h1 className="text-4xl font-bold mt-2">{services.warning}</h1>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} className={cardClass}>
                <XCircle className="text-red-400 mb-3" size={28} />
                <p className="text-red-400 text-base">Critical</p>
                <h1 className="text-4xl font-bold mt-2">{services.critical}</h1>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
              {/* AREA CHART */}

              <motion.div
                whileHover={{ scale: 1.01 }}
                className={`${cardClass} xl:col-span-2`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h1 className="text-2xl font-bold text-cyan-300">
                    Resource Usage
                  </h1>

                  <RefreshCcw className="text-cyan-400" size={20} />
                </div>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient
                          id="colorCpu"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#06b6d4"
                            stopOpacity={0.8}
                          />

                          <stop
                            offset="95%"
                            stopColor="#06b6d4"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <XAxis dataKey="time" stroke="#94a3b8" />

                      <YAxis stroke="#94a3b8" />

                      <Tooltip />

                      <Area
                        type="monotone"
                        dataKey="cpu"
                        stroke="#22d3ee"
                        fillOpacity={1}
                        fill="url(#colorCpu)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* PIE */}

              <motion.div whileHover={{ scale: 1.02 }} className={cardClass}>
                <h1 className="text-2xl font-bold text-cyan-300 mb-4">
                  Infrastructure Health
                </h1>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        dataKey="value"
                        label
                      >
                        {pieData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>

                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* NEW ANALYTICS GRAPH */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className={cardClass}
              >
                <h1 className="text-2xl font-bold text-cyan-300 mb-4">
                  Memory Analytics
                </h1>

                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

                      <XAxis dataKey="time" stroke="#94a3b8" />

                      <YAxis stroke="#94a3b8" />

                      <Tooltip />

                      <Line
                        type="monotone"
                        dataKey="memory"
                        stroke="#22c55e"
                        strokeWidth={3}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className={cardClass}
              >
                <h1 className="text-2xl font-bold text-cyan-300 mb-4">
                  Live System Logs
                </h1>

                <div className="bg-black rounded-2xl p-4 h-[280px] overflow-y-auto font-mono text-sm">
                  {logs.map((log, index) => (
                    <p key={index} className="text-green-400 mb-2">
                      {log}
                    </p>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}

        {/* SERVICES */}

        {activeMenu === "Services" && (
          <div>
            <h1 className="text-4xl font-black text-cyan-300 mb-6">
              Cloud Services
            </h1>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`${cardClass} ${
                    service.status === "Critical"
                      ? "border-red-500"
                      : service.status === "Warning"
                      ? "border-yellow-500"
                      : "border-green-500"
                  }`}
                >
                  <div className="flex justify-between">
                    <div>
                      <h2 className="text-xl font-bold">
                        {service.name}
                      </h2>

                      <p className="text-slate-400 mt-2 text-sm">
                        Machine : {systemMetrics.hostname}
                      </p>

                      <p className="text-slate-400 text-sm">
                        Uptime : {service.uptime}
                      </p>
                    </div>

                    <Shield
                      className={
                        service.status === "Critical"
                          ? "text-red-400"
                          : service.status === "Warning"
                          ? "text-yellow-400"
                          : "text-green-400"
                      }
                      size={32}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <div className="bg-slate-800 rounded-2xl p-3">
                      <div className="flex items-center gap-2">
                        <Cpu className="text-cyan-400" size={18} />
                        <span className="text-sm">CPU</span>
                      </div>

                      <h1 className="text-2xl font-bold mt-2">
                        {service.cpu}
                      </h1>

                      <div className="w-full h-2 bg-slate-700 rounded-full mt-3 overflow-hidden">
                        <div
                          className="h-full bg-cyan-400 rounded-full"
                          style={{ width: service.cpu }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-slate-800 rounded-2xl p-3">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="text-green-400" size={18} />
                        <span className="text-sm">Memory</span>
                      </div>

                      <h1 className="text-2xl font-bold mt-2">
                        {service.memory}
                      </h1>

                      <div className="w-full h-2 bg-slate-700 rounded-full mt-3 overflow-hidden">
                        <div
                          className="h-full bg-green-400 rounded-full"
                          style={{ width: service.memory }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
{/* MONITORING */}

{activeMenu === "Monitoring" && (
  <div>
    <h1 className="text-4xl font-black text-cyan-300 mb-6">
      Real-Time Monitoring
    </h1>

    {/* TOP METRICS */}

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {[
        {
          title: "CPU Usage",
          value: `${systemMetrics.cpuUsage}%`,
          icon: Cpu,
          color: "text-cyan-400",
        },
        {
          title: "Memory Usage",
          value: `${systemMetrics.ramUsage}%`,
          icon: Database,
          color: "text-green-400",
        },
        {
          title: "Network Traffic",
          value: `${systemMetrics.networkDownloadMB} MB/s`,
          icon: Wifi,
          color: "text-yellow-400",
        },
        {
          title: "Active Nodes",
          value: services.total,
          icon: Globe,
          color: "text-purple-400",
        },
      ].map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.03 }}
          className={cardClass}
        >
          <item.icon className={`${item.color} mb-3`} size={28} />

          <p className="text-slate-400 text-sm">{item.title}</p>

          <h1 className="text-4xl font-bold mt-2">{item.value}</h1>
        </motion.div>
      ))}
    </div>

    {/* LIVE CHARTS */}

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <div className={cardClass}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-4">
          CPU Performance
        </h1>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid stroke="#1e293b" />

              <XAxis dataKey="time" stroke="#94a3b8" />

              <YAxis stroke="#94a3b8" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#06b6d4"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={cardClass}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-4">
          Memory Analytics
        </h1>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="time" stroke="#94a3b8" />

              <YAxis stroke="#94a3b8" />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="memory"
                stroke="#22c55e"
                fill="#22c55e55"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    {/* LIVE SERVER STATUS */}

    <div className={`${cardClass} mt-4`}>
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-bold text-cyan-300">
          Infrastructure Status
        </h1>

        <RefreshCcw className="text-cyan-400 animate-spin" size={20} />
      </div>

      <div className="space-y-4">
        {servicesData.map((server, index) => (
          <div
            key={index}
            className="bg-slate-900/60 rounded-2xl p-4 border border-slate-700 flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold text-lg">{server.name}</h2>

              <p className="text-slate-400 text-sm">
                Region: {server.region}
              </p>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <p className="text-slate-400 text-xs">CPU</p>
                <h2 className="font-bold">{server.cpu}</h2>
              </div>

              <div>
                <p className="text-slate-400 text-xs">Memory</p>
                <h2 className="font-bold">{server.memory}</h2>
              </div>

              <div
                className={`px-3 py-1 rounded-full text-sm ${
                  server.status === "Critical"
                    ? "bg-red-500/20 text-red-400"
                    : server.status === "Warning"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : "bg-green-500/20 text-green-400"
                }`}
              >
                {server.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* LIVE TERMINAL */}

    <div className={`${cardClass} mt-4`}>
      <h1 className="text-2xl font-bold text-cyan-300 mb-4">
        AI Monitoring Logs
      </h1>

      <div className="bg-black rounded-2xl p-4 h-[260px] overflow-y-auto font-mono text-sm">
        {logs.map((log, index) => (
          <p key={index} className="text-green-400 mb-2">
            {log}
          </p>
        ))}
      </div>
    </div>
  </div>
)}
{/* ALERTS */}

{activeMenu === "Alerts" && (
  <div>
    <h1 className="text-4xl font-black text-cyan-300 mb-6">
      Security & Incident Alerts
    </h1>

    {/* ALERT STATS */}

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {[
        {
          title: "Critical",
          value: "12",
          color: "text-red-400",
        },
        {
          title: "Warnings",
          value: "28",
          color: "text-yellow-400",
        },
        {
          title: "Resolved",
          value: "94",
          color: "text-green-400",
        },
        {
          title: "AI Detected",
          value: "36",
          color: "text-cyan-400",
        },
      ].map((item, index) => (
        <div key={index} className={cardClass}>
          <p className={`text-lg font-semibold ${item.color}`}>
            {item.title}
          </p>

          <h1 className="text-5xl font-black mt-3">
            {item.value}
          </h1>
        </div>
      ))}
    </div>

    {/* ALERT TABLE */}

    <div className={cardClass}>
      <h1 className="text-2xl font-bold text-cyan-300 mb-5">
        Incident Timeline
      </h1>

      <div className="space-y-4">
        {[
          "CPU spike detected in Payment Service",
          "Memory leak identified in Auth Service",
          "AI auto-scaled Kubernetes containers",
          "Europe node latency increased",
          "Database backup completed successfully",
        ].map((alert, index) => (
          <div
            key={index}
            className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4 flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold">{alert}</h2>

              <p className="text-slate-400 text-sm mt-1">
                {new Date().toLocaleTimeString()}
              </p>
            </div>

            <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl font-semibold">
              Investigate
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
)}
{/* AI INSIGHTS */}

{activeMenu === "AI Insights" && (
  <div>
    <h1 className="text-4xl font-black text-cyan-300 mb-6">
      AI Infrastructure Insights
    </h1>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div className={`${cardClass} xl:col-span-2`}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-5">
          AI Recommendations
        </h1>

        <div className="space-y-4">
          {[
            "Scale Payment Service by 2 instances",
            "Optimize database indexing for Analytics Engine",
            "Reduce API timeout threshold",
            "Enable backup node in Singapore region",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/60 border border-slate-700 rounded-2xl p-4"
            >
              <div className="flex items-center gap-3">
                <BrainCircuit className="text-cyan-400" />

                <p className="font-medium">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={cardClass}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-5">
          AI Health Score
        </h1>

        <div className="flex flex-col items-center justify-center h-[300px]">
          <div className="w-40 h-40 rounded-full border-[12px] border-cyan-400 flex items-center justify-center shadow-[0_0_40px_rgba(0,255,255,0.4)]">
            <h1 className="text-5xl font-black text-cyan-300">
              94%
            </h1>
          </div>

          <p className="text-slate-400 mt-6 text-lg">
            Infrastructure Stability
          </p>
        </div>
      </div>
    </div>
  </div>
)}
{/* ANALYTICS */}

{activeMenu === "Analytics" && (
  <div>
    <h1 className="text-4xl font-black text-cyan-300 mb-6">
      Cloud Analytics
    </h1>

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      <div className={cardClass}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-5">
          Traffic Analytics
        </h1>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid stroke="#1e293b" />

              <XAxis dataKey="time" stroke="#94a3b8" />

              <YAxis stroke="#94a3b8" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#8b5cf6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={cardClass}>
        <h1 className="text-2xl font-bold text-cyan-300 mb-5">
          AI Prediction Metrics
        </h1>

        <div className="space-y-4">
          {[
            "Predictions Made : 128",
            "Auto-Healed Incidents : 42",
            "AI Accuracy : 96%",
            "False Positives : 3%",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/60 rounded-2xl p-4 border border-slate-700"
            >
              <p className="text-lg font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)}
        {/* FLOATING BUTTON */}

        <div className="fixed bottom-6 right-6">
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black p-4 rounded-full shadow-2xl transition-all hover:scale-110">
            <BrainCircuit size={28} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;