"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const saucerRef = useRef(null);
  const beamRef = useRef(null);
  const containerRef = useRef(null);
  const lettersRef = useRef([]);

useEffect(() => {
  const saucer = saucerRef.current;
  const beam = beamRef.current;
  const container = containerRef.current;

  let animationFrame;
  let startTime = null;

  const animateSaucer = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;

    if (container && saucer && lettersRef.current.length > 0) {
      const containerRect = container.getBoundingClientRect();
      const saucerWidth = 164;

      // 🔹 أول وآخر حرف
      const firstLetter = lettersRef.current[0];
      const lastLetter = lettersRef.current[lettersRef.current.length - 1];

      const firstRect = firstLetter.getBoundingClientRect();
      const lastRect = lastLetter.getBoundingClientRect();

      // 🔹 زيادة المسافة في اليسار أكثر
      const minX =
        firstRect.left - containerRect.left - saucerWidth / 2 + firstRect.width / 2 - 80; // ⬅️ زيدنا إلى -80px
      const maxX =
        lastRect.left - containerRect.left - saucerWidth / 2 + lastRect.width / 2 - 99; // نفس تقليل اليمين

      // 🔹 حركة الصحن
      const progress = (Math.sin(elapsed * 0.0005) + 1) / 2;
      const x = minX + progress * (maxX - minX);
      const floatY = Math.sin(elapsed * 0.0015) * 5;

      saucer.style.transform = `translateX(${x}px) translateY(${floatY - 60}px)`;

      // 💡 تأثير الضوء على الحروف
      lettersRef.current.forEach((span) => {
        if (span) {
          const rect = span.getBoundingClientRect();
          const letterCenter = rect.left + rect.width / 2;
          const distance = Math.abs(letterCenter - (containerRect.left + x + saucerWidth / 2));

          const glow = Math.max(0, 1 - distance / 250);

          if (glow > 0) {
            span.style.color = `oklch(calc(100% - ${glow * 62}%) 0.189 293.745)`;
            span.style.textShadow = `0 0 ${glow * 25}px oklch(70% 0.189 293.745 / ${0.6 + glow * 0.4})`;
          } else {
            span.style.color = "white";
            span.style.textShadow = "none";
          }
        }
      });

      // ✨ توهج الصحن
      const glowIntensity = (Math.sin(elapsed * 0.003) + 1) / 2;
      saucer.style.filter = `drop-shadow(0 0 ${10 + glowIntensity * 15}px rgba(0, 255, 255, ${
        0.4 + glowIntensity * 0.4
      }))`;
    }

    animationFrame = requestAnimationFrame(animateSaucer);
  };

  const animateBeam = () => {
    if (beam) {
      const time = Date.now() * 0.001;
      const pulse = (Math.sin(time) * 0.5 + 0.5) * 0.1 + 0.1;
      beam.style.opacity = pulse.toString();
    }
    requestAnimationFrame(animateBeam);
  };

  animationFrame = requestAnimationFrame(animateSaucer);
  animateBeam();

  return () => cancelAnimationFrame(animationFrame);
}, []);



  // اسمك حرف بحرف مع مسافة بين الكلمتين
  const nameParts = "ACHRAF RAFIQ".split(" ");
  const name = [
    ...nameParts[0].split(""),
    " ", // مسافة بين الكلمتين
    ...nameParts[1].split("")
  ];

  return (
    <section
      id="work"
      className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden bg-[oklch(21.6%_0.006_56.043)]"
    >
      {/* الخلفية */}
      <div
        className="absolute inset-0 opacity-25 mix-blend-overlay"
        style={{
          backgroundImage: "url('/textures/street-texture.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* المحتوى */}
      <div
        className="container mx-auto px-6 text-center z-20 mt-58 relative"
        ref={containerRef}
      >
        {/* الصحن - تم تكبيره */}
        <div
          ref={saucerRef}
          className="absolute -top-54 left-0 z-30 transition-transform duration-250"
          style={{ width: "364px", height: "228px" }} // تكبير بمقدار مرتين
        >
          <div className="relative">
            <img
              src="/flyer.png"
              alt="Flying Saucer"
              className="relative w-full h-full object-contain drop-shadow-lg"
            />
            <div ref={beamRef} className="relative mt-2">
              <div className="w-80 h-56 mx-auto beam-core"></div> {/* تكبير الشعاع */}
            </div>
          </div>
        </div>

        {/* النص مع مسافة بين الكلمتين */}
        <div className="mb-8 relative">
          <h1 className="text-7xl font-black mb-4 tracking-tight relative">
            {name.map((char, i) => (
              <span
                key={i}
                ref={(el) => (lettersRef.current[i] = el)}
                className={`inline-block transition-all duration-200 text-white ${
                  char === "" ? "mx-8" : "" // إضافة مسافة أكبر بين الكلمتين
                }`}
                style={{
                  marginRight: char === " " ? "2rem" : "0" // مسافة إضافية
                }}
              >
                {char}
              </span>
            ))}
          </h1>
          <h2 className="text-5xl font-black mb-6 tracking-tight">
            <span className="text-emerald-300">DEVELOPER WEB </span>
            <span className="text-emerald-300">FULL-STACK</span>
          </h2>
        </div>

        <div className="mb-12">
          <span className="text-xl font-bold bg-violet-300 text-black px-4 py-2 rotate-2 inline-block">
            2025
          </span>
        </div>

      </div>

      {/* الأسفل */}
      <div
        className="absolute bottom-0 left-0 w-full h-24 bg-[oklch(14.7%_0.004_49.25)]"
        style={{
          clipPath:
            "polygon(0 60%, 5% 55%, 10% 70%, 20% 50%, 30% 75%, 40% 45%, 50% 70%, 60% 50%, 70% 65%, 80% 45%, 90% 70%, 100% 55%, 100% 100%, 0 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-25 mix-blend-overlay"
          style={{
            backgroundImage: "url('/textures/street-texture.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      {/* CSS */}
      <style jsx global>{`
        @keyframes beam-pulse {
          0%,
          100% {
            opacity: 0.1;
          }
          50% {
            opacity: 0.2;
          }
        }

       .beam-core {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 180, 0.9) 0%,
    rgba(255, 240, 100, 0.9) 25%,
    rgba(255, 220, 60, 0.85) 50%,
    rgba(255, 200, 40, 0.8) 75%,
    transparent 100%
  );
  clip-path: polygon(25% 0%, 75% 0%, 90% 100%, 10% 100%);
  filter: blur(6px) brightness(2.5) drop-shadow(0 0 40px rgba(255, 230, 120, 1));
  animation: beam-pulse 1.8s ease-in-out infinite;
  mix-blend-mode: screen;
  opacity: 1;
}


      `}</style>
    </section>
  );
}