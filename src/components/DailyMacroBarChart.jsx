import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function DailyMacroBarChart({ data }) {
  const chartData = {
    labels: data.map((day) => day.shortLabel),
    datasets: [
      {
        label: "Protein",
        data: data.map((day) => day.protein),
        backgroundColor: "#2f7f6f",
        borderRadius: 8,
      },
      {
        label: "Carbs",
        data: data.map((day) => day.carbs),
        backgroundColor: "#6d8f2c",
        borderRadius: 8,
      },
      {
        label: "Fat",
        data: data.map((day) => day.fat),
        backgroundColor: "#8a5a9e",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#52606d",
          font: {
            weight: "600",
          },
        },
      },
      tooltip: {
        callbacks: {
          label(context) {
            return `${context.dataset.label}: ${context.parsed.y}g`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#52606d",
        },
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: "#7b8794",
          callback(value) {
            return `${value}g`;
          },
        },
        grid: {
          color: "rgba(123, 135, 148, 0.18)",
        },
      },
    },
  };

  return (
    <div className="chart-canvas-wrap bar-chart-wrap">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export default DailyMacroBarChart;
