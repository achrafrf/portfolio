'use client'

export default function Header() {
  return (
    <header className="absolute -top-4 w-full z-50 overflow-hidden bg-[oklch(21.6%_0.006_56.043)]">
      {/* الخلفية مع الملمس الخشن */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
      
      {/* تأثيرات فضائية */}
      <nav className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* الشعار مع اللمسة الفضائية */}
          <div className="flex items-center space-x-3">
            <div className="relative mt-1">
              <img 
                src="/logo.png" 
                alt="STREET_DESIGNER" 
                className="w-24 h-56 sm:w-24 sm:h-24"
              />
            </div>
          </div>
          
          {/* قائمة التنقل - responsive مع خط الجرافيتي */}
          <div className="flex space-x-4 sm:space-x-6 lg:space-x-8">
            {['WORK', 'ABOUT', 'SKILLS', 'CONTACT'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[oklch(76.8% 0.233 130.85)] hover:text-[oklch(94%_0.238_128.85)] transition-all duration-300 font-black text-sm sm:text-lg tracking-wider relative group graffiti-font"
                style={{
                  textShadow: '2px 2px 0px #000, 1px 1px 5px rgba(0,0,0,0.5)',
                  fontFamily: '"Graffiti", "Urban", "Street", cursive'
                }}
              >
                {item}
                {/* تأثير تحتي جرافيتي */}
                <div className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-[oklch(84.1%_0.238_128.85)] to-[oklch(94%_0.238_128.85)] group-hover:w-full transition-all duration-500 rounded-full"></div>
                {/* تأثير spray */}
                <div className="absolute -inset-2 bg-[oklch(84.1%_0.238_128.85)] opacity-0 group-hover:opacity-10 blur-sm rounded-lg transition-opacity duration-300"></div>
              </a>
            ))}
          </div>

          {/* زر القائمة للموبايل */}
          <button className="lg:hidden flex flex-col space-y-1 w-6 h-6 justify-center items-center group">
            <div className="w-6 h-0.5 bg-[oklch(84.1%_0.238_128.85)] group-hover:bg-[oklch(94%_0.238_128.85)] transition-colors duration-300"></div>
            <div className="w-6 h-0.5 bg-[oklch(84.1%_0.238_128.85)] group-hover:bg-[oklch(94%_0.238_128.85)] transition-colors duration-300"></div>
            <div className="w-6 h-0.5 bg-[oklch(84.1%_0.238_128.85)] group-hover:bg-[oklch(94%_0.238_128.85)] transition-colors duration-300"></div>
          </button>
        </div>
      </nav>

      {/* إضافة خط الجرافيتي */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Rock+Salt&family=Fredericka+the+Great&display=swap');
        
        .graffiti-font {
          font-family: 'Permanent Marker', 'Rock Salt', 'Fredericka the Great', cursive;
          font-weight: 900;
          letter-spacing: 1px;
        }

        /* تأثير اهتزاز خفيف عند Hover */
        .graffiti-font:hover {
          animation: graffiti-shake 0.3s ease-in-out;
        }

        @keyframes graffiti-shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-1px) rotate(-0.5deg); }
          75% { transform: translateX(1px) rotate(0.5deg); }
        }

        /* تحسين المظهر على الأجهزة الصغيرة */
        @media (max-width: 640px) {
          .graffiti-font {
            font-size: 0.875rem;
            text-shadow: 1px 1px 0px #000, 1px 1px 3px rgba(0,0,0,0.5);
          }
        }
      `}</style>
    </header>
  )
}