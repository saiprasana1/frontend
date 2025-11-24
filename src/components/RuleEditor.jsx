import { useState, useEffect } from "react";
import { getRules, createRule, deleteRule } from "../api";

export default function RuleEditor() {
  const [rules, setRules] = useState([]);
  const [service, setService] = useState("");
  const [metric, setMetric] = useState("error_rate");
  const [threshold, setThreshold] = useState(0.2);

  async function load() {
    const res = await getRules();
    setRules(res.rules || []);
  }

  async function addRule() {
    if (!service) return alert("Service name required!");

    await createRule({ service, metric, threshold });
    load();
    setService("");
  }

  async function removeRule(id) {
    await deleteRule(id);
    load();
  }

  useEffect(() => { load(); }, []);

  return (
    <div className="card bg-gray-900 text-white p-5 rounded-lg shadow-md">
      <h4 className="text-lg font-semibold mb-4">Alert Rules</h4>

      <div className="flex gap-3 flex-wrap mb-4">
        <input
          className="bg-black text-white border border-gray-700 px-3 py-2 rounded"
          placeholder="service"
          value={service}
          onChange={e => setService(e.target.value)}
        />

        <select
          className="bg-black text-white border border-gray-700 px-3 py-2 rounded"
          value={metric}
          onChange={e => setMetric(e.target.value)}
        >
          <option value="error_rate">error_rate</option>
          <option value="latency">latency</option>
        </select>

        <input
          type="number"
          step="0.01"
          className="bg-black text-white border border-gray-700 px-3 py-2 rounded w-24"
          value={threshold}
          onChange={e => setThreshold(parseFloat(e.target.value))}
        />

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          onClick={addRule}
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {rules.map(r => (
          <li
            key={r.id}
            className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded"
          >
            <span>
              {r.service} — {r.metric} — {r.threshold}
            </span>

            <button
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
              onClick={() => removeRule(r.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
