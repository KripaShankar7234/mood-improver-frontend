// components/MoodChart.jsx
import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { fetchAnalytics } from "../api/moodApi";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function MoodChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetchAnalytics()
      .then((data) => {
        if (!data || Object.keys(data).length === 0) {
          setChartData(null);
          return;
        }

        setChartData({
          labels: Object.keys(data),
          datasets: [
            {
              data: Object.values(data),
              backgroundColor: ["#60a5fa", "#f87171", "#34d399"],
            },
          ],
        });
      })
      .catch(() => setChartData(null));
  }, []);

  if (!chartData) {
    return (
      <div className="p-4 bg-white shadow rounded-xl">
        <p className="text-sm text-gray-500">No analytics yet</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-xl shadow max-h-[320px]">
      <h2 className="mb-2 font-bold">📈 Mood Analytics</h2>
      <div className="h-[250px]">
        <Pie data={chartData} />
      </div>
    </div>
  );
}
