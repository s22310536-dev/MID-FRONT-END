import React from "react";

export default function Education({ items }) {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border">
      <h2 className="text-xl font-bold text-indigo-700 mb-3">Education</h2>
      <div className="space-y-4">
        {items.map((ed, i) => (
          <div key={i} className="flex justify-between items-start">
            <div>
              <div className="font-semibold">{ed.degree}</div>
              <div className="text-sm text-gray-600">{ed.school}</div>
            </div>
            <div className="text-sm text-gray-500">{ed.period}</div>
          </div>
        ))}
      </div>
    </section>
  );
}