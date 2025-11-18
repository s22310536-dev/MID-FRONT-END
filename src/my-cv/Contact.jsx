import React from "react";

export default function Contact({ contacts }) {
  return (
    <section className="w-full bg-white py-16 md:py-20 px-6 md:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-500 mb-12 text-center">
          CONTACT
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Email */}
          <div className="text-center space-y-3 p-6 border border-gray-200 hover:border-teal-500 transition-colors duration-200">
            <div className="text-3xl mb-2">📧</div>
            <h3 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Email</h3>
            <a
              href={`mailto:${contacts.email}`}
              className="text-gray-600 hover:text-teal-500 transition-colors text-sm break-all"
            >
              {contacts.email}
            </a>
          </div>

          {/* GitHub */}
          <div className="text-center space-y-3 p-6 border border-gray-200 hover:border-teal-500 transition-colors duration-200">
            <div className="text-3xl mb-2">💻</div>
            <h3 className="font-bold text-gray-900 uppercase text-sm tracking-wide">GitHub</h3>
            <a
              href={contacts.github}
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-teal-500 transition-colors text-sm break-all"
            >
              {contacts.github.replace("https://", "")}
            </a>
          </div>

          {/* Instagram */}
          <div className="text-center space-y-3 p-6 border border-gray-200 hover:border-teal-500 transition-colors duration-200">
            <div className="text-3xl mb-2">📱</div>
            <h3 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Instagram</h3>
            <span className="text-gray-600 text-sm">
              {contacts.instagram}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}