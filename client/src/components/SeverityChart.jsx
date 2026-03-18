import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const palette = {
  critical: "#ff5d73",
  high: "#ff9f43",
  medium: "#ffd166",
  low: "#3ddc97",
};

export default function SeverityChart({ data }) {
  return (
    <section className="panel chart-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Severity split</p>
          <h2>Alerts by severity</h2>
        </div>
      </div>

      <div className="chart-wrap">
        <Bar
          data={{
            labels: data.map((item) => item.severity.toUpperCase()),
            datasets: [
              {
                label: "Alerts",
                data: data.map((item) => item.count),
                backgroundColor: data.map((item) => palette[item.severity]),
                borderRadius: 10,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
            },
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: "#d7def7" },
              },
              y: {
                beginAtZero: true,
                ticks: { color: "#97a5d6", precision: 0 },
                grid: { color: "rgba(151, 165, 214, 0.15)" },
              },
            },
          }}
        />
      </div>
    </section>
  );
}
