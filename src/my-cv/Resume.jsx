import React from "react";

export default function Resume({ experience, education }) {
  return (
    <section className="w-full bg-white py-16 md:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Experiences */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-teal-500 mb-8">EXPERIENCES</h2>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <div key={index} className="space-y-2 border-l-4 border-teal-500 pl-6">
                  <h3 className="text-xl md:text-2xl font-bold text-black">{item.role}</h3>
                  <p className="text-gray-600 font-medium">{item.company}</p>
                  <p className="text-gray-500 text-sm">{item.period}</p>
                  {item.desc && (
                    <p className="text-gray-500 text-sm leading-relaxed mt-2">{item.desc}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-teal-500 mb-8">EDUCATION</h2>
            <div className="space-y-6">
              {education.map((ed, i) => (
                <div key={i} className="space-y-2 border-l-4 border-teal-500 pl-6">
                  <h3 className="text-xl md:text-2xl font-bold text-black">{ed.degree}</h3>
                  <p className="text-gray-600 font-medium">{ed.school}</p>
                  <p className="text-gray-500 text-sm">{ed.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}