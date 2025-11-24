import React, { useEffect, useState } from "react";
import AlertsPanel from "../components/AlertsPanel";
import RuleEditor from "../components/RuleEditor";
import { getAlerts, ackAlert } from "../api";

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  async function loadAlerts() {
    const res = await getAlerts();
    setAlerts(res.alerts || []);
  }

  async function ack(id) {
    await ackAlert(id);
    loadAlerts();
  }

  useEffect(() => {
    loadAlerts();
    const t = setInterval(loadAlerts, 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="card bg-gray-900 text-white p-4 rounded-md mb-6">
        <h3 className="text-xl font-semibold">Global Alerts</h3>
      </div>

      {/* Alerts Panel */}
      <div className="mb-8">
        <AlertsPanel alerts={alerts} onAck={ack} />
      </div>

      {/* RuleEditor */}
      <div className="bg-gray-900 p-4 rounded-md">
        <RuleEditor />
      </div>
    </div>
  );
}
