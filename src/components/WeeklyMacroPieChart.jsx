import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function WeeklyMacroPieChart({ totalProtein, totalCarbs, totalFat }) {
  const total = totalProtein + totalCarbs + totalFat;

  if (total === 0) {
    return <p className="empty-state-copy">No weekly macro totals are available yet.</p>;
  }

  const data = {
    labels: ["Protein", "Carbs", "Fat"],
    datasets: [
      {
        data: [totalProtein, totalCarbs, totalFat],
        backgroundColor: ["#2f7f6f", "#6d8f2c", "#8a5a9e"],
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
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
            const value = context.parsed;
            const percentage = Math.round((value / total) * 100);
            return `${context.label}: ${value}g (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="chart-canvas-wrap pie-chart-canvas-wrap">
      <Pie data={data} options={options} />
    </div>
  );
}

export default WeeklyMacroPieChart;
