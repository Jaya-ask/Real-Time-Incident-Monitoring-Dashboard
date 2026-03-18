import { WebSocketServer } from "ws";

const port = Number(process.env.PORT || 8080);
const severities = ["critical", "high", "medium", "low"];
const services = ["Auth", "Payments", "API Gateway", "Database", "Worker Queue", "CDN"];
const sources = ["SIEM", "WAF", "CloudWatch", "Kubernetes", "EDR", "Uptime"];
const messages = [
  "Repeated failed login attempts detected",
  "Traffic spike breached expected threshold",
  "Node reported elevated CPU saturation",
  "Database replica lag exceeded tolerance",
  "Suspicious outbound traffic pattern observed",
  "Customer checkout latency degraded",
];

const wss = new WebSocketServer({ port });
let nextId = 7;

const seedAlerts = [
  createAlert(1, "critical", "API Gateway", "SIEM", "API error rate exceeded 15%"),
  createAlert(2, "high", "Payments", "CloudWatch", "Checkout failures rising across regions"),
  createAlert(3, "medium", "Database", "Kubernetes", "Replica restart loop detected"),
  createAlert(4, "low", "CDN", "Uptime", "Cache hit ratio slightly below baseline"),
  createAlert(5, "high", "Auth", "EDR", "MFA challenge failure anomaly"),
  createAlert(6, "medium", "Worker Queue", "SIEM", "Queue delay nearing SLO budget"),
];

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function createAlert(id, severity, service, source, message) {
  const now = new Date();
  return {
    id,
    severity,
    service,
    source,
    message,
    status: severity === "critical" ? "open" : Math.random() > 0.55 ? "open" : "investigating",
    assignee: ["SOC", "Platform", "On-call", "SRE"][Math.floor(Math.random() * 4)],
    timestamp: now.toISOString(),
  };
}

function randomAlert() {
  return createAlert(nextId++, pick(severities), pick(services), pick(sources), pick(messages));
}

function broadcast(payload) {
  const data = JSON.stringify(payload);
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(data);
    }
  }
}

wss.on("connection", (socket) => {
  socket.send(JSON.stringify({ type: "seed", alerts: seedAlerts }));
  socket.send(JSON.stringify({ type: "meta", connectedAt: new Date().toISOString() }));
});

setInterval(() => {
  broadcast({ type: "alert", alert: randomAlert() });
}, 2500);

console.log(`WebSocket server listening on ws://localhost:${port}`);
