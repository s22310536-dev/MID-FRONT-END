import React from "react";

export default function AboutMe({ aboutme }) {
  return (
    <section className="bg-white p-8 rounded-2xl shadow-md border flex flex-col md:flex-row items-center gap-6">

      {/* FOTO dari PUBLIC */}
      <img
        src="/formal (2).jpg"
        alt="Natalia"
        className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover shadow-lg"
      />

      <div>
        <h2 className="text-2xl font-bold text-indigo-700 mb-3">About Me</h2>
        <p className="text-gray-700 leading-relaxed">{aboutme}</p>
      </div>

    </section>
  );
}