import React from "react";

export default function Portfolio({ skill = [] }) {
  const defaultSkill = [
    { id: 1, title: "BEM UNKLAB", category: "Graphic Design" },
    { id: 2, title: "Maleosan.id", category: "Research & Analysis" },
    { id: 3, title: "Kordinator SEKBID 9", category: "Documentation" },
    { id: 4, title: "12th Internasional Scholar's Conference 2025", category: "Photography" },
    { id: 5, title: "Staff", category: "Content Creation" },
    { id: 6, title: "Head of Marketing", category: "Marketing Lead" }
  ];

  const displayProjects = skill.length > 0 ? skill : defaultSkill;

  return (
    <section className="w-full bg-gray-50 py-16 md:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-500 mb-12 text-center">
          PORTFOLIO
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
  {displayProjects.map((p) => (
    <div
      key={p.id}
      className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm hover:shadow-md transition-all w-full max-w-[140px] md:max-w-[160px] flex flex-col items-center"
    >
      <div className="w-full h-auto flex items-center justify-center bg-gray-50 rounded-lg p-2">
        <img
          src={p.image}
          alt={p.title || "Portfolio Image"}
          className="w-full h-full object-contain"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x400?text=Image";
          }}
        />
      </div>

      {p.title && (
        <p className="text-xs md:text-sm font-medium text-gray-700 text-center mt-2">
          {p.title}
        </p>
      )}
    </div>
  ))}
</div>

      </div>
    </section>
  );
}