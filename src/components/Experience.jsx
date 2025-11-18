import React from "react";

export default function Experience({ items }) {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border">
      <h2 className="text-xl font-bold text-indigo-700 mb-3">Experience</h2>
      <div className="space-y-4">
        {items.map((it, idx) => (
          <div key={idx} className="flex flex-col md:flex-row md:justify-between md:items-start">
            <div>
              <div className="font-semibold">{it.role} <span className="text-sm text-gray-500">— {it.company}</span></div>
              <div className="text-sm text-gray-600 mt-1">{it.desc}</div>
            </div>
            <div className="text-sm text-gray-500 mt-2 md:mt-0">{it.period}</div>
          </div>
        ))}
      </div>
    </section>
  );
}