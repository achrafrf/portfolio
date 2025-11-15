"use client";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center text-white bg-[oklch(14.7%_0.004_49.25)] overflow-hidden"
    >
      {/* الخلفية مع الملمس الخشن */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* الصور بطريقة الجرافيتي */}
      
      {/* أعلى اليمين - smosi.jpg */}
      <div className="absolute top-8 right-8 z-20 transform rotate-6 group hover:rotate-0 transition-transform duration-500">
        <div className="relative">
          <img
            src="/smosi.jpg"
            alt="Smosi Graffiti"
            className="w-32 h-32 object-cover rounded-lg shadow-2xl group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>

      {/* أعلى اليسار - africa.jpg */}
      <div className="absolute top-8 left-8 z-20 transform -rotate-6 group hover:rotate-0 transition-transform duration-500">
        <div className="relative">
          <img
            src="/africa.jpg"
            alt="Africa Graffiti"
            className="w-32 h-40 object-cover rounded-lg shadow-2xl group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>

      {/* أسفل اليسار - panaux.jpg */}
      <div className="absolute bottom-0 right-0 z-20 transform rotate-3 group hover:rotate-0 transition-transform duration-500">
        <div className="relative">
          <img
            src="/panaux.png"
            alt="Panaux Graffiti"
            className="w-56 h-84 object-cover rounded-lg shadow-2xl group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>

      {/* محتوى الصفحة */}
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* الصورة الشخصية */}
        <div className="flex justify-center">
          <div className="relative group">
            <img
              src="/achraf.png"
              alt="Achraf Rafiq"
              className="w-76 h-96 object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        {/* النصوص والمعلومات */}
        <div>
          <h2 className="text-6xl font-black mb-6 tracking-tight">
            <span className="text-emerald-500">ACHRAF</span>{" "}
            <span className="text-white">RAFIQ</span>
          </h2>
          <h3 className="text-2xl font-semibold text-gray-300 mb-4">
            Web Developer | Full-Stack | Digital Street Artist 💻
          </h3>

          <p className="text-lg text-gray-400 leading-relaxed border-l-4 border-purple-500 pl-4 mb-8">
            Passionate about merging code and creativity.  
            I bring together urban aesthetics with modern web design —  
            building digital experiences that carry street energy, authenticity, and boldness.
          </p>

          {/* زر تحميل الـCV */}
          <a
            href="/cv/achraf-rafiq-cv.pdf"
            download
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-pink-500/50"
          >
            Download CV
          </a>
        </div>
      </div>

    </section>
  );
}