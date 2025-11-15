export default function Footer() {
  return (
    <footer className="relative bg-[oklch(21.6%_0.006_56.043)] text-white overflow-hidden">
      {/* SVG معكوس للأعلى */}
      <div
        className="absolute top-0 left-0 w-full h-32 bg-[oklch(14.7%_0.004_49.25)]"
        style={{
          clipPath:
            "polygon(0 40%, 5% 45%, 10% 30%, 20% 50%, 30% 25%, 40% 55%, 50% 30%, 60% 50%, 70% 35%, 80% 55%, 90% 30%, 100% 45%, 100% 0%, 0 0%)",
          boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
        }}
      > {/* تأثير texture خشن */}
        <div
          className="absolute inset-0 opacity-25 mix-blend-overlay"
          style={{
            backgroundImage: "url('/textures/street-texture.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div></div>

      {/* الخلفية مع الملمس */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* المحتوى الرئيسي */}
      <div className="container mx-auto px-6 pt-32 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* العمود 1: الشعار والمعلومات */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black mb-4">
              <span className="text-pink-500">ACHRAF</span>{" "}
              <span className="text-white">RAFIQ</span>
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed border-l-2 border-pink-500 pl-4">
              Digital Street Artist & Full-Stack Developer  
              Merging urban aesthetics with modern web technology  
              Creating bold digital experiences with street soul
            </p>
            
            {/* وسائل التواصل الاجتماعي */}
            <div className="flex space-x-4">
              {[
                { name: "GitHub", icon: "💻", link: "#" },
                { name: "LinkedIn", icon: "💼", link: "#" },
                { name: "Instagram", icon: "📸", link: "#" },
                { name: "Behance", icon: "🎨", link: "#" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="w-12 h-12 bg-gray-800 hover:bg-pink-600 border-2 border-gray-700 hover:border-pink-500 flex items-center justify-center rounded-lg transition-all duration-300 hover:scale-110"
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* العمود 2: الروابط السريعة */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-pink-500 border-b-2 border-gray-700 pb-2">
              QUICK LINKS
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", link: "#home" },
                { name: "About", link: "#about" },
                { name: "Projects", link: "#projects" },
                { name: "Skills", link: "#skills" },
                { name: "Contact", link: "#contact" }
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="text-gray-300 hover:text-pink-500 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-pink-500 mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود 3: معلومات الاتصال */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-pink-500 border-b-2 border-gray-700 pb-2">
              CONTACT
            </h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <span className="w-6 text-pink-500">📧</span>
                <span className="ml-2">itsachrafrafiq@gmail.com</span>
              </div>
              <div className="flex items-center">
                <span className="w-6 text-pink-500">📱</span>
                <span className="ml-2">+212 767113363</span>
              </div>
              <div className="flex items-center">
                <span className="w-6 text-pink-500">📍</span>
                <span className="ml-2">Morocco,SAFI</span>
              </div>
            </div>

            {/* زر الاتصال */}
            <a
              href="#contact"
              className="inline-block mt-6 bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-6 rounded-xl border-2 border-pink-500 hover:shadow-pink-500/50 transition-all duration-300"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2026 Achraf Rafiq. All rights reserved. | Street Inspired Design
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-pink-500 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* تأثيرات الزوايا */}
      <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-pink-500 opacity-50"></div>
      <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-pink-500 opacity-50"></div>
    </footer>
  );
}