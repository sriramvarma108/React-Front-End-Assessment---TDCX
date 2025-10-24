import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export const PieChart = ({ pieData }) => {
  const data = {
    labels: [],
    datasets: [
      {
        label: "Tasks",
        data: pieData || [0, 0], // fallback in case pieData is undefined
        backgroundColor: ["#F4F4F6", "#5285EC"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="h-24 w-24">
      <Pie data={data} />
    </div>
  );
};
