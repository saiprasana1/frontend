import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MetricChart from '../components/MetricChart';
import LogsViewer from '../components/LogsViewer';
import AlertsPanel from '../components/AlertsPanel';
import { getMetrics, getAlerts, ackAlert } from '../api';

export default function ServiceDetails() {
  const { name } = useParams();
  const [series, setSeries] = useState([]);
  const [alerts, setAlerts] = useState([]);

  async function loadMetrics() {
    const to = new Date().toISOString();
    const from = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const res = await getMetrics(name, 'latency', from, to, 60000);
    setSeries(res.series || []);
  }

  async function loadAlerts() {
    const res = await getAlerts();
    setAlerts(res.alerts.filter(a => a.service === name));
  }

  async function handleAck(id) {
    await ackAlert(id);
    loadAlerts();
  }

  useEffect(() => {
    loadMetrics();
    loadAlerts();
    const t = setInterval(() => {
      loadMetrics();
      loadAlerts();
    }, 5000);
    return () => clearInterval(t);
  }, [name]);

  return (
    <div className="text-white">

      <div className="card bg-gray-900 p-5 rounded-lg shadow-md mb-5">
        <h3 className="text-xl font-semibold">Service: {name}</h3>
      </div>

      <div className="flex gap-5">
        <div className="flex-1">
          <div className="bg-gray-900 p-5 rounded-lg mb-5">
            <MetricChart series={series} title="Latency (ms)" />
          </div>

          <div className="bg-gray-900 p-5 rounded-lg">
            <LogsViewer service={name} />
          </div>
        </div>

        <div className="w-[340px] bg-gray-900 rounded-lg p-5">
          <AlertsPanel alerts={alerts} onAck={handleAck} />
        </div>
      </div>
    </div>
  );
}
