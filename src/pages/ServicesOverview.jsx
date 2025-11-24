import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { generateMock, getAlerts } from '../api';

export default function ServicesOverview() {
  const [services] = useState(['payments', 'checkout', 'users']);
  const [alerts, setAlerts] = useState([]);

  async function loadAlerts() {
    const res = await getAlerts();
    setAlerts(res.alerts || []);
  }

  useEffect(() => {
    loadAlerts();
  }, []);

  function countAlertsFor(svc) {
    return alerts.filter(a => a.service === svc).length;
  }

  async function makeMock() {
    await generateMock();
    await loadAlerts();
    alert('Mock data generated for 1 hour. Refresh to see updated stats.');
  }

  return (
    <div className="text-white">

      <div className="card bg-gray-900 p-5 rounded-lg shadow-md mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-semibold">Services</h3>
            <div className="text-gray-400 text-sm">Monitored services</div>
          </div>

          <button
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-white rounded"
            onClick={makeMock}
          >
            Generate Mock Data
          </button>
        </div>
      </div>

      <div className="card bg-gray-900 p-5 rounded-lg shadow-md">
        {services.map(s => (
          <div key={s} className="flex justify-between items-center border-b border-gray-800 py-3">
            <div>
              <div className="font-bold">{s}</div>
              <div className="text-gray-400 text-sm">
                Health: <span className="bg-green-600 text-white px-2 py-1 rounded text-xs">OK</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-gray-300 text-sm">
                {countAlertsFor(s)} active alerts
              </div>
              <Link to={`/service/${s}`}>
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-white rounded">
                  Open
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
