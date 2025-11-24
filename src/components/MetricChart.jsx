import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default function MetricChart({ series, title }) {
  const data = {
    labels: series.map(s => new Date(s.timestamp).toLocaleTimeString()),
    datasets: [
      {
        label: title || 'value',
        data: series.map(s => s.value),
        borderWidth: 2
      }
    ]
  };

  const options = {
    maintainAspectRatio: false,
    scales: {
      x: { ticks: { color: '#ddd' } },
      y: { ticks: { color: '#ddd' }, beginAtZero: false }
    },
    plugins: {
      legend: { labels: { color: '#fff' } }
    }
  };

  return (
    <div className="card bg-gray-900 text-white p-4 rounded-lg shadow-md" style={{ height: 300 }}>
      <h4 className="text-lg mb-3 font-semibold">{title}</h4>
      <Line data={data} options={options} />
    </div>
  );
}
