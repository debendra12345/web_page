"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const bgRef = useRef<HTMLDivElement>(null);
  const carWrapperRef = useRef<HTMLDivElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  
  const perfCountRef = useRef<HTMLSpanElement>(null);
  const renderCountRef = useRef<HTMLSpanElement>(null);
  const fpsCountRef = useRef<HTMLSpanElement>(null);

  // Split headline text "WELCOME ITZ FIZZ"
  const headlineString = "WELCOME ITZ FIZZ";
  const headlineChars = headlineString.split('');

  useEffect(() => {
    let ctx = gsap.context(() => {
      // --- 1. Initial States ---
      gsap.set(".headline-char", { opacity: 0, scale: 0.95, y: 60, filter: "blur(10px)" });
      gsap.set(".stat-card", { opacity: 0, y: 40 });
      gsap.set(carWrapperRef.current, { scale: 1.05, y: 50, opacity: 0 });

      // --- 2. Progress Bar Scrubs globally ---
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true
        }
      });

      // --- 3. Intro Timeline (On Mount) ---
      // This strictly controls the inside elements (.headline-char, .stat-card)
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl.to(".headline-char", {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        stagger: { amount: 0.8, from: "start" },
        duration: 1.5,
      })
      .to(".stat-card", {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
      }, "-=0.8")
      .to(carWrapperRef.current, {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power3.out"
      }, "-=1.5");

      // Number count-ups bypassing react state for 60fps
      introTl.to({ val: 0 }, {
        val: 98, duration: 1.5, ease: "power2.out",
        onUpdate: function() { if(perfCountRef.current) perfCountRef.current.innerText = Math.floor(this.targets()[0].val) + "%"; }
      }, "-=1.0")
      .to({ val: 0 }, {
        val: 1.2, duration: 1.5, ease: "power2.out",
        onUpdate: function() { if(renderCountRef.current) renderCountRef.current.innerText = this.targets()[0].val.toFixed(1) + "s"; }
      }, "-=1.2")
      .to({ val: 0 }, {
        val: 60, duration: 1.5, ease: "power2.out",
        onUpdate: function() { if(fpsCountRef.current) fpsCountRef.current.innerText = Math.floor(this.targets()[0].val) + "fps"; }
      }, "-=1.4");

      // --- 4. Fluid Smooth Scroll Parallax ---
      // This strictly controls the wrapper elements to avoid conflicting with Intro Timeline!
      
      const scrollTriggerSettings = {
        trigger: "#hero-section", 
        start: "top top", 
        end: "bottom top", 
        scrub: 1 
      };

      // Headline wrapper fades out and floats up smoothly
      gsap.to(headlineRef.current, {
        y: -100, opacity: 0,
        scrollTrigger: scrollTriggerSettings
      });

      // Stats wrapper fades out and adds blur smoothly
      gsap.to(statsRef.current, {
        y: -150, opacity: 0, filter: "blur(8px)", scale: 0.95,
        scrollTrigger: scrollTriggerSettings
      });

      // Car gracefully zooms and moves forward, passing below the text
      gsap.to(carWrapperRef.current, {
        scale: 1.15, y: -50,
        scrollTrigger: scrollTriggerSettings
      });

      // Background moves slowly downward creating depth
      gsap.to(bgRef.current, {
        y: 100, 
        scrollTrigger: scrollTriggerSettings
      });
      
      // Ambient lighting reacts
      gsap.to(ambientLightRef.current, {
        backgroundColor: "rgba(192, 132, 252, 0.15)", y: 150,
        scrollTrigger: scrollTriggerSettings
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="bg-[#030303] text-white min-h-[200vh] font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* Visual FX Layers */}
      <div 
        className="fixed inset-0 z-[100] pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "url('data:image/svg+xml;utf8,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.8\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }}
      />
      <div className="fixed inset-0 z-[99] pointer-events-none shadow-[inset_0_0_250px_rgba(0,0,0,0.95)]" />
      <div ref={progressBarRef} className="fixed top-0 left-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 z-[110] origin-left scale-x-0 w-full" />

      {/* Ambient Light */}
      <div 
        ref={ambientLightRef} 
        className="fixed top-1/4 left-1/4 w-[60vw] h-[60vh] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none z-[-1] transition-colors duration-1000"
      />

      {/* Unpinned Standard Heights Parallax Container */}
      <section id="hero-section" className="relative w-full h-screen overflow-hidden">
        
        {/* Deep Parallax Background */}
        <div ref={bgRef} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-black/50 to-[#030303]" />
        </div>

        {/* Midground Parallax Car */}
        <div ref={carWrapperRef} className="absolute w-full h-full pointer-events-none flex justify-center items-end pb-[5vh] z-10 overflow-visible">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600" 
            alt="Cinematic Sports Car" 
            className="w-[100%] md:w-[85%] max-w-[1400px] object-cover rounded-[2rem]"
            style={{ 
              WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)',
              maskImage: 'linear-gradient(to top, transparent 0%, black 15%, black 85%, transparent 100%)'
            }}
          />
        </div>

        {/* Foreground Text Parallax */}
        <div className="absolute inset-0 z-30 flex flex-col justify-center items-center mt-[-10vh]">
          
          {/* Headline string logic utilizing wrapper isolation */}
          <h1 
            ref={headlineRef} 
            className="flex flex-wrap justify-center text-3xl md:text-6xl lg:text-[5.5rem] font-bold tracking-[0.3em] md:tracking-[0.6em] text-center mb-10 w-full px-4 uppercase"
            style={{ willChange: "transform, opacity" }}
          >
            {headlineChars.map((char, index) => {
              if (char === ' ') {
                return <span key={index} className="inline-block px-1 md:px-3"></span>;
              }
              return (
                <span 
                  key={index} 
                  className="headline-char inline-block" 
                  style={{ 
                    background: "linear-gradient(to bottom right, #ffffff, #e5e7eb, #9ca3af)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: "0 0 30px rgba(255,255,255,0.1)",
                    willChange: "transform, opacity, filter"
                  }}
                >
                  {char}
                </span>
              );
            })}
          </h1>

          {/* Stats Section Container Isolated */}
          <div 
            ref={statsRef} 
            className="container max-w-5xl mx-auto p-6 md:p-8 rounded-[2rem] transition-colors border-white/5 hover:border-white/20"
            style={{
              background: 'rgba(20, 20, 20, 0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
              willChange: "transform, opacity, filter"
            }}
          >
            <div className="flex flex-col md:flex-row justify-between text-center gap-6 md:gap-0">
              
              <div className="stat-card flex-1 group cursor-pointer relative overflow-hidden rounded-xl p-4">
                <div className="flex flex-col items-center relative z-10">
                  <span ref={perfCountRef} className="text-5xl md:text-6xl font-black transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                    0%
                  </span>
                  <span className="text-xs tracking-[0.3em] text-gray-400 uppercase mt-3 font-bold">System Perf</span>
                </div>
              </div>

              <div className="hidden md:block w-px bg-white/10 mx-2" />

              <div className="stat-card flex-1 group cursor-pointer relative overflow-hidden rounded-xl p-4">
                <div className="flex flex-col items-center relative z-10">
                  <span ref={renderCountRef} className="text-5xl md:text-6xl font-black transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                    0.0s
                  </span>
                  <span className="text-xs tracking-[0.3em] text-gray-400 uppercase mt-3 font-bold">Render Speed</span>
                </div>
              </div>

              <div className="hidden md:block w-px bg-white/10 mx-2" />

              <div className="stat-card flex-1 group cursor-pointer relative overflow-hidden rounded-xl p-4">
                <div className="flex flex-col items-center relative z-10">
                  <span ref={fpsCountRef} className="text-5xl md:text-6xl font-black transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-yellow-400">
                    0fps
                  </span>
                  <span className="text-xs tracking-[0.3em] text-gray-400 uppercase mt-3 font-bold">Motion Frame</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Completion Spacer Element */}
      <section className="min-h-screen flex items-center justify-center relative z-40 bg-[#030303] px-4">
        <div className="text-center max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            Smooth Parallax.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 opacity-75 leading-relaxed font-light">
            One fluid, continuous motion. The headline fades upwards gracefully, the glass container blurs slightly as it rises, and the vehicle executes a gorgeous transform while scrolling seamlessly into the content.
          </p>
        </div>
      </section>

    </main>
  );
}
