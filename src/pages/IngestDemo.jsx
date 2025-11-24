import React, { useState } from 'react';
import { ingest } from '../api';

export default function IngestDemo() {
  const [svc, setSvc] = useState('payments');
  const [type, setType] = useState('metric');
  const [metricName, setMetricName] = useState('latency');
  const [value, setValue] = useState(200);
  const [msg, setMsg] = useState('demo log');

  async function send() {
    if (type === 'metric') {
      await ingest({
        type: 'metric',
        service: svc,
        timestamp: new Date().toISOString(),
        fields: { name: metricName, value: Number(value) }
      });
    } else {
      await ingest({
        type: 'log',
        service: svc,
        timestamp: new Date().toISOString(),
        fields: { level: 'error', message: msg }
      });
    }
    alert('sent');
  }

  return (
    <div className="card bg-gray-900 text-white p-5 rounded-lg shadow-md">
      <h3 className="text-xl mb-4 font-semibold">Ingest Demo</h3>

      <div className="filters flex gap-4 mb-4">
        <select
          value={svc}
          onChange={e => setSvc(e.target.value)}
          className="bg-black text-white border border-gray-700 rounded px-3 py-2"
        >
          <option>payments</option>
          <option>checkout</option>
          <option>users</option>
        </select>

        <select
          value={type}
          onChange={e => setType(e.target.value)}
          className="bg-black text-white border border-gray-700 rounded px-3 py-2"
        >
          <option value="metric">metric</option>
          <option value="log">log</option>
        </select>
      </div>

      {type === 'metric' ? (
        <div>
          <div className="text-sm text-gray-300">Metric name</div>
          <input
            className="bg-black text-white border border-gray-700 rounded px-3 py-2 mb-3 w-full"
            value={metricName}
            onChange={e => setMetricName(e.target.value)}
          />

          <div className="text-sm text-gray-300">Value</div>
          <input
            className="bg-black text-white border border-gray-700 rounded px-3 py-2 w-full"
            type="number"
            value={value}
            onChange={e => setValue(Number(e.target.value))}
          />
        </div>
      ) : (
        <div>
          <div className="text-sm text-gray-300">Message</div>
          <input
            className="bg-black text-white border border-gray-700 rounded px-3 py-2 w-full"
            value={msg}
            onChange={e => setMsg(e.target.value)}
          />
        </div>
      )}

      <div className="mt-4">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          onClick={send}
        >
          Send
        </button>
      </div>
    </div>
  );
}
