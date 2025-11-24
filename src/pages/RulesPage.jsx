import { useEffect, useState } from "react";
import { getRules, createRule, deleteRule } from "../api";

export default function RulesPage() {
  const [rules, setRules] = useState([]);
  const [form, setForm] = useState({ name: "", service: "", threshold: "" });

  async function load() {
    const res = await getRules();
    setRules(res.rules || []);
  }

  async function addRule(e) {
    e.preventDefault();
    await createRule({
      name: form.name,
      service: form.service,
      threshold: parseFloat(form.threshold)
    });
    setForm({ name: "", service: "", threshold: "" });
    load();
  }

  async function del(id) {
    await deleteRule(id);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="text-white">

      {/* Add Rule Card */}
      <div className="card bg-gray-900 p-5 rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-semibold mb-4">Alert Rules</h3>

        <form onSubmit={addRule} className="flex gap-3 flex-wrap">
          <input
            placeholder="Rule Name"
            className="bg-black text-white border border-gray-700 rounded px-3 py-2"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Service Name"
            className="bg-black text-white border border-gray-700 rounded px-3 py-2"
            value={form.service}
            onChange={e => setForm({ ...form, service: e.target.value })}
          />

          <input
            placeholder="Threshold (0-1)"
            className="bg-black text-white border border-gray-700 rounded px-3 py-2"
            value={form.threshold}
            onChange={e => setForm({ ...form, threshold: e.target.value })}
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
            Add Rule
          </button>
        </form>
      </div>

      {/* Existing Rules */}
      <div className="card bg-gray-900 p-5 rounded-lg shadow-md">
        {rules.length === 0 && <div>No rules</div>}

        {rules.map(r => (
          <div
            key={r.id}
            className="flex justify-between items-center p-3 border-b border-gray-800"
          >
            <div>
              <strong>{r.name}</strong>
              <div className="text-gray-400 text-sm">
                Service: {r.service} — Threshold: {(r.threshold * 100).toFixed(1)}%
              </div>
            </div>

            <button
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white"
              onClick={() => del(r.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
