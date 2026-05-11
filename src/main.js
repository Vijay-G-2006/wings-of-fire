import './style.css';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.querySelector('#app').innerHTML = `
  <main class="w-full relative bg-slate-900">
    <!-- Hero Section -->
    <section id="hero" class="panel h-screen w-full relative flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img id="hero-bg" src="/assets/hero_bg.png" alt="Hero Background" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
      </div>
      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto hero-content mt-20">
        <h1 class="text-6xl md:text-9xl font-serif font-black mb-2 drop-shadow-2xl text-white uppercase tracking-tight">Wings of Fire</h1>
        <div class="h-2 w-32 bg-orange-500 mx-auto mb-6"></div>
        <h2 class="text-2xl md:text-4xl font-sans font-bold text-yellow-400 mb-8 tracking-widest uppercase drop-shadow-md">Dr. APJ Abdul Kalam</h2>
        
        <div class="mt-24 animate-bounce scroll-indicator">
          <span class="text-white opacity-80 text-xs tracking-[0.3em] uppercase block mb-3 font-bold">Scroll to discover</span>
          <svg class="w-8 h-8 mx-auto text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
        </div>
      </div>
    </section>

    <!-- Section 1: Early Life -->
    <section id="early-life" class="panel h-screen w-full relative flex items-center justify-start overflow-hidden">
      <div class="absolute inset-0 z-0">
         <img src="/assets/rameswaram.png" alt="Rameswaram Background" class="w-full h-full object-cover parallax-bg scale-110 origin-center" />
         <div class="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-5/12 ml-4 md:ml-20 p-10 md:p-14 paper-texture clip-torn rounded-sm transform rotate-1 transition-transform hover:rotate-0 duration-500">
        <h3 class="text-4xl md:text-5xl font-serif font-black bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-6 uppercase tracking-tighter">Humble Beginnings</h3>
        <p class="text-lg md:text-xl font-sans font-semibold text-slate-800 leading-relaxed">
          Born in Rameswaram, young Kalam sold newspapers to support his family. 
          His early fascination with the flight of seagulls fueled a relentless, lifelong drive to touch the skies.
        </p>
      </div>
    </section>

    <!-- Section 2: Education -->
    <section id="education" class="panel h-screen w-full relative flex items-center justify-end overflow-hidden">
      <div class="absolute inset-0 z-0">
         <img src="/assets/mit_chennai.png" alt="MIT Chennai Background" class="w-full h-full object-cover parallax-bg scale-110 origin-center" />
         <div class="absolute inset-0 bg-gradient-to-l from-teal-900/90 via-teal-900/40 to-transparent"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-5/12 mr-4 md:mr-20 p-10 md:p-14 paper-texture clip-torn rounded-sm transform -rotate-1 transition-transform hover:rotate-0 duration-500">
        <h3 class="text-4xl md:text-5xl font-serif font-black bg-gradient-to-r from-teal-700 to-blue-700 bg-clip-text text-transparent mb-6 uppercase tracking-tighter">The Pursuit of Knowledge</h3>
        <p class="text-lg md:text-xl font-sans font-semibold text-slate-800 leading-relaxed">
          A narrow miss at becoming a fighter pilot didn't stop him. 
          At the Madras Institute of Technology, he mastered aeronautical engineering, discovering that destiny had a different sky ready for him to conquer.
        </p>
      </div>
    </section>

    <!-- Section 3: Missile Man -->
    <section id="missile-man" class="panel h-screen w-full relative flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 z-0">
         <img src="/assets/rocket_bg.png" alt="Space Background" class="w-full h-full object-cover parallax-bg scale-110 origin-bottom" />
         <div class="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/80"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-8/12 p-10 md:p-16 paper-texture-dark clip-torn rounded-sm text-center border border-white/10 mt-32">
        <h3 class="text-6xl md:text-7xl font-serif font-black bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent mb-4 uppercase tracking-tighter">The Missile Man</h3>
        <p class="text-xl font-bold text-orange-400 mb-8 tracking-[0.2em] uppercase">ISRO & DRDO Pioneer</p>
        
        <p class="text-lg md:text-2xl font-sans text-gray-200 leading-relaxed max-w-2xl mx-auto">
          He spearheaded India's first indigenous satellite launch vehicle (SLV-III) and masterminded the Integrated Guided Missile Development Programme, securing the nation's technological sovereignty.
        </p>
      </div>

      <!-- Animated Rocket SVG -->
      <div class="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2 opacity-80 z-20 w-32 h-32 flying-rocket drop-shadow-2xl">
        <svg viewBox="0 0 24 24" fill="url(#orange-grad)"><defs><linearGradient id="orange-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFD700" /><stop offset="100%" stop-color="#FF4500" /></linearGradient></defs><path d="M13.13 22.19L11.5 18.36C13.07 17.78 14.54 17 15.9 16.09L13.13 22.19M5.64 12.5L1.81 10.87L7.91 8.1C7 9.46 6.22 10.93 5.64 12.5M21.61 2.39C21.61 2.39 16.66 .269 11 5.94C8.81 8.13 7.5 11.5 7.5 11.5L4.34 10.36L2.83 11.88L6.5 15.54L4 18.06L4.71 18.77L5.42 19.48L7.94 16.96L11.62 20.62L13.14 19.1L12 15.95C12 15.95 15.38 14.64 17.56 12.45C23.23 6.78 21.61 2.39 21.61 2.39M14.38 7.5C15.5 7.5 16.38 8.39 16.38 9.5C16.38 10.6 15.5 11.5 14.38 11.5C13.27 11.5 12.38 10.6 12.38 9.5C12.38 8.39 13.27 7.5 14.38 7.5Z"/></svg>
      </div>
    </section>

    <!-- Section 4: The People's President -->
    <section id="president" class="panel h-screen w-full relative flex items-center justify-start overflow-hidden">
      <div class="absolute inset-0 z-0">
         <img src="/assets/rashtrapati_bhavan.png" alt="Rashtrapati Bhavan Background" class="w-full h-full object-cover parallax-bg scale-110 origin-center" />
         <div class="absolute inset-0 bg-gradient-to-r from-orange-950/90 via-orange-900/40 to-transparent"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-5/12 ml-4 md:ml-20 p-10 md:p-14 paper-texture clip-torn rounded-sm transform rotate-1 transition-transform hover:rotate-0 duration-500">
        <h3 class="text-4xl md:text-5xl font-serif font-black bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-6 uppercase tracking-tighter">The People's President</h3>
        <p class="text-lg md:text-xl font-sans font-semibold text-slate-800 leading-relaxed">
          Uniquely loved across all political spectrums, he opened the doors of Rashtrapati Bhavan to the common people. 
          His presidency was defined by profound compassion and an unwavering mission to ignite the minds of the youth.
        </p>
      </div>
    </section>

    <!-- Section 5: Legacy -->
    <section id="legacy" class="panel h-screen w-full relative flex items-center justify-center overflow-hidden">
       <div class="absolute inset-0 z-0">
         <img src="/assets/legacy.png" alt="Legacy Background" class="w-full h-full object-cover parallax-bg scale-110 origin-center" />
         <div class="absolute inset-0 bg-gradient-to-b from-slate-900/40 to-slate-900"></div>
      </div>
      
      <div class="relative z-10 w-full md:w-8/12 p-10 md:p-16 paper-texture-dark clip-torn rounded-sm text-center border border-white/10 mt-10">
        <h3 class="text-6xl md:text-8xl font-serif font-black bg-gradient-to-r from-yellow-300 to-orange-500 bg-clip-text text-transparent mb-8 uppercase tracking-tighter">An Eternal Legacy</h3>
        <p class="text-2xl md:text-4xl text-white font-serif italic mb-10 leading-tight drop-shadow-lg">
          "Dream, dream, dream.<br/> Dreams transform into thoughts and thoughts result in action."
        </p>
        <p class="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light">
          A life dedicated to education and righteousness, proving that with pure intent and hard work, anyone can touch the stars.
        </p>
        <div class="pt-8 border-t border-white/20 text-gray-400 text-sm tracking-[0.3em] uppercase">
          Designed & Developed by <span class="text-yellow-500 font-black text-base ml-1 tracking-normal">Vijay G</span>
        </div>
      </div>
    </section>
  </main>
`;

// Wait for DOM to be ready
setTimeout(() => {
  // Setup panels for scrollytelling pinning effect
  const panels = gsap.utils.toArray('.panel');
  
  panels.forEach((panel, i) => {
    // Pin each panel so the next one slides over it
    ScrollTrigger.create({
      trigger: panel,
      start: "top top",
      pin: true, 
      pinSpacing: false,
      end: i === panels.length - 1 ? "bottom top" : "bottom top",
    });

    // Parallax background effect for the image inside the panel
    const bgImage = panel.querySelector('.parallax-bg');
    if (bgImage) {
      gsap.to(bgImage, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    // Animate the paper text boxes fading/sliding in
    const paperBox = panel.querySelector('.paper-texture, .paper-texture-dark');
    if (paperBox) {
      gsap.from(paperBox, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: panel,
          start: "top 50%", 
        }
      });
    }
  });

  // Hero Parallax specifically
  gsap.to("#hero-bg", {
    scale: 1.2,
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
  
  gsap.to(".hero-content", {
    yPercent: -50,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // Specific Missile Man Rocket Animation
  gsap.to(".flying-rocket", {
    y: -window.innerHeight * 1.5,
    x: 300,
    scale: 1.5,
    rotation: 15,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: "#missile-man",
      start: "top center",
      end: "bottom top",
      scrub: 1 // smooth scrubbing
    }
  });

}, 100);
