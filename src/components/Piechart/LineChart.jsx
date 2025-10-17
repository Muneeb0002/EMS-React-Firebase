import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Chart.js ke components register karne zaroori hain
ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart = () => {
  // Chart ka data
  const data = {
    labels: ["Jan", "Feb", "March", "April", "May","June","July","Sep","Oct","Nov","Dec"],
    datasets: [
      {
        label: "Color Distribution",
        data: [12, 19, 3, 5, 2,6,7,3,5,6,8,12], // Ye numbers slices ke size define karte hain
        backgroundColor: [
          "rgba(255, 0, 55, 0.6)",
          "rgba(0, 69, 116, 0.6)",
          "orange",
          "skyblue",
          "purple",
          "grey",
          "green",
          "yellow",
          "red",
          "violet",
          "indigo",
          "greenYellow",
          "whitesmoke"

        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "white",
           "green",
           "yellow",
          "red",
          "violet",
          "indigo",
          "greenYellow",
          "whitesmoke"

        ],
        borderWidth: 1,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      title: {
        display: true,
        text: "Pie Chart Example (React + Chart.js)",
      },
    },
  };

  return <Pie data={data} options={options} />;
};

export default PieChart;
