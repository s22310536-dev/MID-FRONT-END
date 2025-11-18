import React, { useEffect, useState } from "react";
import Profile from "./component/Header";
import Resume from "./component/Resume";
import Portofolio from "./component/Portofolio";
import Contact from "./component/Contact";
import fallbackData from "../db.json";

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const [profile, experience, education, projects] = await Promise.all([
          fetch("http://localhost:3001/profile").then((res) => res.json()),
          fetch("http://localhost:3001/experience").then((res) => res.json()),
          fetch("http://localhost:3001/education").then((res) => res.json()),
          fetch("http://localhost:3001/projects").then((res) => res.json()),
        ]);

        if (isMounted) {
          setData({ profile, experience, education, projects });
        }
      } catch (error) {
        console.error("Error loading data from JSON Server:", error);
        console.log("Pastikan JSON Server berjalan di port 3001. Menggunakan data lokal.");
        if (isMounted) {
          setData(fallbackData);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-teal-500 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hamburger Menu */}
      <div className="fixed top-6 left-6 z-50">
        <button className="w-10 h-10 flex flex-col justify-center gap-1.5 hover:opacity-70 transition-opacity">
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>
      </div>

      {/* Main Content */}
      <div className="w-full">
        {/* Profile Section - Split Screen */}
        <Profile profile={data.profile} />

        {/* Resume Section */}
        <Resume
          profile={data.profile}
          experience={data.experience}
          education={data.education}
        />

        {/* Portfolio Section */}
        <Portofolio projects={data.projects} />
        
        {/* Contact Section */}
        <Contact contacts={data.profile.contacts} />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-gray-500 text-sm md:text-base">
            Copyright © <span className="text-teal-500 font-semibold">{data.profile.name}</span>. All rights reserved.
          </p>
       
          <div className="flex justify-center gap-4 pt-4">
            <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">f</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">t</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">g+</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">p</a>
            <a href="#" className="text-gray-400 hover:text-teal-500 transition-colors">d</a>
          </div>
        </div>
      </footer>
    </div>
  );
}