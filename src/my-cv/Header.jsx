import React from "react";

export default function HeaderProfile({ profile }) {
  return (
    <section className="w-full min-h-screen bg-white flex flex-col lg:flex-row">
      {/* LEFT - Photo Section */}
      <div className="w-full max-w-[220px] sm:max-w-[260px] md:max-w-[300px] lg:max-w-[340px] xl:max-w-[360px] mx-auto">
  <div className="aspect-[3/4] overflow-hidden bg-white border border-gray-200 rounded-3xl shadow-md">
    <img
      src="formal (2).jpg"
      alt={profile.name}
      className="w-full h-full object-cover object-top"
    />
  </div>
</div>

      {/* RIGHT - Content Section */}
      <div className="w-full lg:w-7/12 bg-white flex items-center justify-center p-8 lg:p-12 xl:p-16">
        <div className="w-full max-w-2xl space-y-8 md:space-y-10">
          
          {/* Header */}
          <div className="space-y-3">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-black">
              Hallo saya,  <span className="font-bold text-teal-500">{profile.name.toUpperCase()}</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-light">
              {profile.title.split(' ').map((word, i) => 
                i === 0 ? (
                  <span key={i}><span className="text-teal-500">{word}</span> </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              )}
            </p>
          </div>

          {/* Introduction Paragraph */}
          <div className="space-y-4">
            <p className="text-base md:text-lg text-gray-500 leading-relaxed">
              {profile.about1 || profile.about || "Saya adalah mahasiswa Ilmu Komputer Universitas Klabat yang mendalami bidang desain grafis. Saya menikmati proses merancang elemen visual yang estetik, komunikatif, dan selaras dengan kebutuhan pengguna."}
            </p>
          </div>

          {/* Tools */}
<div className="space-y-3">
  <h3 className="text-xs md:text-sm font-semibold text-gray-500 tracking-[0.2em] uppercase">
    Preferred Tools
  </h3>

  <div className="grid grid-cols-5 gap-3">
    {[
      { src: "/canva.png", alt: "Canva" },
      { src: "/instagram.png", alt: "Instagram" },
      { src: "/capcut.png", alt: "CapCut" },
      { src: "/tiktok.png", alt: "TikTok" },
      { src: "/figma.png", alt: "Figma" },
    ].map((tool) => (
      <div
        key={tool.alt}
        className="w-6 h-6 md:w-7 md:h-7 bg-white border border-gray-200 rounded-lg p-1 shadow-sm flex items-center justify-center"
      >
        <img
          src={tool.src}
          alt={tool.alt}
          className="w-full h-full object-contain"
        />
      </div>
    ))}
  </div>
</div>


       
          {/* Social Media Icons */}
          <div className="flex gap-2.5 md:gap-3.5 flex-wrap">
            {["f", "t", "g+", "p", "d", "be"].map((icon) => (
              <a
                key={icon}
                href="#"
                className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gray-700 hover:bg-gray-800 flex items-center justify-center transition-colors duration-200 text-white text-sm"
              >
                {icon}
              </a>
            ))}
            <a
              href={profile.contacts.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-teal-500 hover:bg-teal-600 flex items-center justify-center transition-colors duration-200 text-white text-sm"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}