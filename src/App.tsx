import React, { useRef, useState } from 'react';
import { Play, Shield, UserPlus, ChevronDown, CheckCircle2, ArrowRight, Activity, Cpu, ArrowUpRight, Lock, Zap, Database, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AnimatedNumber = ({ value, prefix = "", suffix = "", decimals = 0, duration = 2.5 }: { value: number, prefix?: string, suffix?: string, decimals?: number, duration?: number }) => {
  const valRef = useRef({ val: 0 });
  const spanRef = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    gsap.to(valRef.current, {
      val: value,
      duration: duration,
      ease: "power3.out",
      scrollTrigger: {
        trigger: spanRef.current,
        start: "top 90%",
      },
      onUpdate: () => {
        if (spanRef.current) {
          const formatted = valRef.current.val.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          spanRef.current.innerText = prefix + formatted + suffix;
        }
      }
    });
  }, []);
  return <span ref={spanRef}>{prefix}{(0).toFixed(decimals)}{suffix}</span>;
};

export default function App() {
  const container = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const yieldVaults = [
    { pair: 'ETH—USDC', apr: 12.4, tvl: 45.2, risk: 'LOW' },
    { pair: 'wBTC—RETH', apr: 8.9, tvl: 112.8, risk: 'LOW' },
    { pair: 'ORBIT—ETH', apr: 45.2, tvl: 8.4, risk: 'HIGH' },
    { pair: 'LINK—USDT', apr: 6.5, tvl: 22.1, risk: 'LOW' },
    { pair: 'UNI—ETH', apr: 18.2, tvl: 34.0, risk: 'MED' },
    { pair: 'AAVE—USDC', apr: 11.1, tvl: 89.5, risk: 'LOW' }
  ];

  const nextYield = () => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.firstElementChild?.clientWidth || 300;
      sliderRef.current.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
    }
  };

  const prevYield = () => {
    if (sliderRef.current) {
      const cardWidth = sliderRef.current.firstElementChild?.clientWidth || 300;
      sliderRef.current.scrollBy({ left: -(cardWidth + 24), behavior: 'smooth' });
    }
  };

  useGSAP(() => {
    // 1. Hero Reveal Animations
    gsap.from('.hero-element', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.1
    });

    gsap.from('.hero-title-line', {
      yPercent: 120,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power4.out',
      delay: 0.2
    });

    // 2. Floating Background Nodes
    gsap.to('.floating-node', {
      y: -15,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: {
        each: 0.4,
        from: 'random'
      }
    });

    // 3. Infinite Marquee
    gsap.to('.marquee-track', {
      xPercent: -50,
      ease: 'none',
      duration: 25,
      repeat: -1
    });

    // 4. Bento Grid Scroll Reveal
    gsap.from('.bento-item', {
      scrollTrigger: {
        trigger: '.bento-grid',
        start: 'top 85%',
      },
      y: 80,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: 'power4.out'
    });

    // 5. Chart Bars Grow
    gsap.from('.chart-bar', {
      scrollTrigger: {
        trigger: '.chart-container',
        start: 'top 80%',
      },
      scaleY: 0,
      transformOrigin: 'bottom',
      duration: 1,
      stagger: 0.05,
      ease: 'back.out(1.5)',
      delay: 0.3
    });

    // 6. Yield section cards
    gsap.from('.yield-card', {
      scrollTrigger: {
        trigger: '.yield-section',
        start: 'top 80%',
      },
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out'
    });

    // 7. Security Terminal (Stagger from left)
    gsap.from('.terminal-item', {
      scrollTrigger: {
        trigger: '.terminal-section',
        start: 'top 80%',
      },
      x: -40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out'
    });

    // 8. Wallet Nodes (Stagger from right)
    gsap.fromTo('.wallet-node', 
      { x: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.wallet-sys-section',
          start: 'top 70%',
        },
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }
    );

    // 9. Floating Circle Button
    gsap.to('.circle-button-anim', {
      rotation: 15,
      y: -10,
      duration: 4,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    });

    // 10. Global Text Reveal Animations
    gsap.utils.toArray('h2, h3, h4, p, .reveal-text').forEach((elem: any) => {
      // Prevent double animation for hero elements
      if (elem.closest('.hero-element') || elem.classList.contains('hero-title-line')) return;
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 90%',
        },
        y: 25,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out'
      });
    });

  }, { scope: container });

  const partners = [
    { name: 'Vercel', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 22H22L12 2Z" fill="currentColor"/></svg> },
    { name: 'LOOM', icon: <Activity className="w-5 h-5 stroke-1" /> },
    { name: 'CASH APP', icon: null },
    { name: 'LOOPS', icon: null },
    { name: 'ZAPIER', icon: null },
    { name: 'RAYCAST ↗', icon: null, highlight: true }
  ];

  return (
    <div ref={container} className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden relative flex flex-col font-sans selection:bg-[#D4FF00]/30 selection:text-[#D4FF00]">
      
      {/* --- Artistic Graphic Background --- */}
      <div className="absolute top-0 right-0 w-[500px] md:w-[60vw] h-[100vh] bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] z-[0] pointer-events-none" />
      <div className="absolute top-0 right-[25vw] w-[1px] h-[100vh] bg-white/10 z-[0] pointer-events-none" />
      <div className="absolute top-[20%] right-[10vw] w-[200px] h-[300px] border border-[#D4FF00]/30 -rotate-[15deg] z-[0] pointer-events-none" />

      {/* --- Minimal Navigation Bar --- */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-10 w-full max-w-[1200px] mx-auto hero-element">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 animate-[spin_12s_linear_infinite]">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="60 30" className="text-white/20 group-hover:text-white transition-colors duration-500" />
            </svg>
            <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 animate-[spin_18s_linear_infinite_reverse]">
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="40 40" className="text-[#D4FF00]/50 group-hover:text-[#D4FF00] transition-colors duration-500" />
            </svg>
            <div className="w-3 h-3 bg-white group-hover:bg-[#D4FF00] rounded-full transition-colors duration-500" />
          </div>
          <div className="font-black text-2xl md:text-3xl tracking-tighter uppercase whitespace-nowrap mt-1">
            ORBIT<span className="text-white/30 text-[12px] md:text-[14px] font-bold align-top ml-1">&copy;</span>
          </div>
        </div>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[2px] font-medium">
          {['Home', 'DeFi App', 'Vaults', 'Manifesto'].map((item, i) => (
            <button key={i} className={`transition-all hover:scale-105 ${i === 0 ? 'text-[#D4FF00]' : 'text-white/60 hover:text-white'}`}>
              {item}
            </button>
          ))}
          <div className="relative group/dropdown">
            <button className="flex items-center gap-2 text-white/80 hover:text-white transition-all ml-4">
              Protection <ChevronDown className="w-3 h-3 group-hover/dropdown:rotate-180 transition-transform duration-300" />
            </button>
            {/* Dropdown Menu */}
            <div className="absolute top-full left-4 pt-6 opacity-0 translate-y-2 pointer-events-none group-hover/dropdown:opacity-100 group-hover/dropdown:translate-y-0 group-hover/dropdown:pointer-events-auto transition-all duration-300">
               <div className="bg-[#0A0A0A] border border-white/20 p-6 flex flex-col gap-5 min-w-[200px] shadow-2xl">
                  <a href="#" className="text-[10px] text-white/60 hover:text-[#D4FF00] hover:translate-x-2 transition-all uppercase tracking-[2px] flex items-center gap-3">
                     <Shield className="w-4 h-4" /> Firewall Config
                  </a>
                  <a href="#" className="text-[10px] text-white/60 hover:text-[#D4FF00] hover:translate-x-2 transition-all uppercase tracking-[2px] flex items-center gap-3">
                     <Database className="w-4 h-4" /> Audit Logs
                  </a>
                  <a href="#" className="text-[10px] text-white/60 hover:text-[#D4FF00] hover:translate-x-2 transition-all uppercase tracking-[2px] flex items-center gap-3">
                     <Activity className="w-4 h-4" /> Threat Map
                  </a>
               </div>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6 text-[11px] uppercase tracking-[2px] font-medium">
          <button className="flex items-center gap-2 text-white/80 hover:text-white transition-all">
             <UserPlus className="w-4 h-4" /> Account
          </button>
        </div>
      </nav>

      {/* --- Main Hero Section --- */}
      <section className="relative z-10 flex flex-col justify-center min-h-[70vh] px-6 max-w-[1200px] mx-auto w-full overflow-hidden pt-4 md:pt-24 pb-10">
         {/* Floating Decorative Elements (Nodes) */}
         <div className="absolute inset-0 pointer-events-none max-w-[1400px] mx-auto z-[-1] hidden md:block">
            <div className="floating-node absolute top-[10%] left-[15%] flex flex-col items-center opacity-40">
               <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-white/20 mb-2" />
               <div className="w-[3px] h-[3px] bg-white" />
               <span className="text-[10px] mt-2 font-black tracking-[2px] text-white/60 uppercase">Cortex</span>
               <span className="text-[9px] text-[#D4FF00] mt-1"><AnimatedNumber value={30.345} decimals={3} /></span>
            </div>

             <div className="floating-node absolute top-[25%] right-[25%] flex flex-col items-center opacity-40">
               <div className="w-[3px] h-[3px] bg-white" />
               <div className="w-[1px] h-40 bg-gradient-to-t from-transparent to-white/20 mt-2" />
               <span className="text-[10px] absolute -right-12 top-0 font-black tracking-[2px] text-white/60 uppercase">Quant</span>
               <span className="text-[9px] absolute -right-12 top-4 text-[#D4FF00]"><AnimatedNumber value={1.836} decimals={3} /></span>
            </div>

            <div className="floating-node absolute bottom-[20%] left-[8%] flex items-center opacity-40">
               <span className="text-[10px] text-[#D4FF00] absolute -top-4 right-0"><AnimatedNumber value={19248} /></span>
               <span className="text-[10px] font-black tracking-[2px] text-white/60 uppercase absolute -top-8 right-0">Aelf</span>
               <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-white/20 mr-2" />
               <div className="w-[3px] h-[3px] bg-white" />
            </div>

            <div className="floating-node absolute bottom-[10%] right-[10%] flex flex-col items-center opacity-40">
               <span className="text-[10px] font-black tracking-[2px] text-white/60 uppercase mb-1">Meeton</span>
               <span className="text-[9px] text-[#D4FF00] mb-2"><AnimatedNumber value={440} /></span>
               <div className="w-[3px] h-[3px] bg-white" />
               <div className="w-[1px] h-32 bg-gradient-to-t from-transparent to-white/20 mt-2" />
            </div>
         </div>

         {/* Hero Content */}
         <div className="flex items-center gap-4 mb-2 opacity-60 hero-element">
            <Shield className="w-5 h-5 text-white stroke-1" />
            <span className="text-[11px] font-bold uppercase tracking-[2px] text-white">Unlock Your Assets Spark!</span>
         </div>

         <h1 className="text-[60px] md:text-[140px] font-black tracking-[-3px] md:tracking-[-8px] uppercase leading-[0.85] flex flex-col items-start mt-4">
           <div className="overflow-hidden pb-2 w-full"><span className="hero-title-line block truncate">One-click</span></div>
           <div className="overflow-hidden pb-2 w-full"><span className="hero-title-line outline-text block truncate">For Asset</span></div>
           <div className="overflow-hidden pb-2 w-full"><span className="hero-title-line accent-text mt-2 md:mt-0 block truncate">Defense</span></div>
         </h1>
         
         <div className="relative w-full flex flex-col md:flex-row justify-between items-start md:items-end mt-12 md:mt-24 hero-element gap-12 md:gap-0">
             <div className="flex flex-col gap-8">
                 <p className="text-[12px] md:text-[14px] leading-[1.6] text-white/60 max-w-sm">
                   Dive into the art assets, where innovative blockchain technology meets financial expertise within an exploration of architectural reductionism.
                 </p>
                 <div className="flex items-center gap-8">
                    <button className="uppercase tracking-[2px] text-[11px] font-bold border-b border-[#D4FF00] pb-1 hover:text-[#D4FF00] transition-colors flex items-center gap-2">
                      Open App <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="uppercase tracking-[2px] text-[11px] font-bold text-white/40 hover:text-white transition-colors">
                      Discover More
                    </button>
                 </div>
             </div>
             
             <div className="hidden md:flex flex-col items-end gap-16 relative">
                 <div className="circle-button circle-button-anim absolute right-0 bottom-12 bg-black/50 backdrop-blur-sm z-20">
                    Explore
                 </div>
                 <div className="flex items-center gap-4 text-[10px] text-white/40 uppercase tracking-[4px]">
                    02:03 <div className="w-8 h-[1px] bg-white/20" /> Scroll
                 </div>
             </div>
         </div>
      </section>

      {/* --- Partners Strip --- */}
      <div className="border-y border-white/10 mt-12 py-8 relative z-10 bg-black overflow-hidden flex w-full">
        <div className="marquee-track flex gap-20 px-10 w-[200%] items-center opacity-60">
          {[...partners, ...partners, ...partners, ...partners].map((partner, i) => (
             <span key={i} className={`text-sm font-bold uppercase tracking-[4px] flex items-center gap-2 shrink-0 ${partner.highlight ? 'text-[#D4FF00]' : ''}`}>
               {partner.icon}
               {partner.name}
             </span>
          ))}
        </div>
      </div>

      {/* --- Bento Grid Section: Insights --- */}
      <section className="bento-grid relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20">
         <div className="mb-12 md:mb-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-0">
          <div className="overflow-hidden">
            <h2 className="hero-title-line text-[50px] md:text-[90px] font-black tracking-[-2px] md:tracking-[-4px] uppercase outline-text leading-none mb-4">Marvellous<br/><span className="text-white normal-case font-black tracking-[-2px] md:tracking-[-4px] outline-none" style={{ WebkitTextStroke: 0 }}>Insights</span></h2>
          </div>
          <p className="text-[12px] md:text-[14px] text-white/40 max-w-sm md:text-right leading-[1.6]">
            Save your team's precious time. Config replaces the lengthy process of manual BOM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-white/20 border border-white/20">
          
          {/* Top Left Card: WorldWide Map / Stats */}
          <div className="md:col-span-7 bg-[#0A0A0A] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group bento-item">
            <div className="absolute top-0 right-0 w-[150px] h-[150px] border border-[#D4FF00]/10 rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="flex justify-between items-start relative z-10">
              <div>
                <h3 className="text-[50px] md:text-[80px] font-black tracking-[-2px] md:tracking-[-4px] text-white leading-none mb-4 flex items-start">
                   <AnimatedNumber value={98.2} decimals={1} /><span className="text-2xl md:text-4xl text-[#D4FF00] mt-2">%</span>
                </h3>
                <p className="text-[10px] text-white/40 tracking-[2px] uppercase font-bold">Spots . WorldWide</p>
              </div>
              
              {/* Decorative Map Abstract */}
              <div className="relative w-24 h-24 md:w-40 md:h-32 border border-white/10 mt-4 overflow-hidden shrink-0">
                 <div className="absolute inset-0 border border-white/20 rounded-[100%] transform scale-[2] translate-x-10" />
                 <div className="absolute top-[30%] left-[20%] w-[4px] h-[4px] bg-[#D4FF00] animate-ping" />
                 <div className="absolute top-[80%] right-[30%] w-[4px] h-[4px] bg-white pulse" />
                 <div className="absolute top-[40%] right-[10%] w-[3px] h-[3px] bg-white/50" />
                 
                 <div className="absolute top-2 left-2 text-[9px] font-bold text-white/60 tracking-[1px] uppercase">Spot 2</div>
                 <div className="absolute bottom-2 right-2 text-[9px] font-bold text-[#D4FF00] tracking-[1px] uppercase">Spot 3</div>
              </div>
            </div>

            <div className="mt-12 md:mt-20 flex flex-col md:flex-row gap-4 md:gap-6 relative z-10 w-full">
              <button className="text-[10px] w-full md:w-auto justify-center font-bold uppercase tracking-[2px] border border-white/20 px-6 py-4 text-white hover:border-[#D4FF00] hover:text-[#D4FF00] transition-all flex items-center gap-3">
                 <Activity className="w-4 h-4" /> Opens Spots dev
              </button>
              <button className="text-[10px] w-full md:w-auto justify-center font-bold uppercase tracking-[2px] bg-white text-black px-6 py-4 hover:bg-[#D4FF00] transition-all flex items-center gap-3 hover:-translate-y-1">
                 <CheckCircle2 className="w-4 h-4" /> Assign issue
              </button>
            </div>
          </div>

          {/* Top Right Card: Liquidity Labyrinth */}
          <div className="md:col-span-5 bg-[#0A0A0A] p-8 md:p-10 relative overflow-hidden flex flex-col justify-between bento-item">
            <div>
               <h4 className="text-2xl font-black uppercase tracking-[-1px] mb-4">Liquidity Labyrinth</h4>
               <p className="text-[13px] text-white/40 leading-[1.6]">Liquidity Labyrinth, where each turn reveals new opportunities in space.</p>
            </div>
            
            <div className="chart-container flex items-end gap-6 h-40 mt-12">
              {[45, 80, 60, 95, 40].map((height, i) => (
                <div key={i} className="chart-bar relative w-[2px] bg-white/20 hover:bg-[#D4FF00] transition-all" style={{ height: `${height}%` }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 border border-[#D4FF00] bg-[#0A0A0A] hover:bg-[#D4FF00] transition-colors rounded-none" />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Left Card: Success Transactions */}
          <div className="md:col-span-5 bg-[#0A0A0A] p-8 md:p-10 relative overflow-hidden flex flex-col justify-end bento-item">
             <div className="absolute top-10 right-10 w-24 h-24 border border-white/5 rotate-45 floating-node" />
             <div className="absolute bottom-10 left-10 w-12 h-12 border border-[#D4FF00]/20 -rotate-12 floating-node" />
             
             <div className="relative z-10 mt-32 border-t border-white/20 pt-8">
                <h4 className="text-2xl font-black uppercase tracking-[-1px] mb-4 outline-text">Success Transactions</h4>
                <p className="text-[13px] text-white/40 leading-[1.6]">
                  Innovative blockchain technology meets financial expertise to empower your investment journey.
                </p>
             </div>
          </div>

          {/* Bottom Right Card: Space Opportunities */}
          <div className="md:col-span-7 bg-[#0A0A0A] p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 relative overflow-hidden bento-item">
             
             {/* Left Column Stats */}
             <div className="flex flex-col justify-between relative z-10">
                <div className="flex flex-col gap-10">
                   <div className="border-l border-[#D4FF00] pl-6">
                     <span className="text-[10px] text-white/40 font-bold uppercase tracking-[2px] block mb-2">Financial Phase</span>
                     <div className="text-[30px] md:text-[40px] font-black tracking-[-1px] md:tracking-[-2px] leading-none mb-1"><AnimatedNumber value={19.2} decimals={1} /></div>
                     <div className="text-[12px] text-white/30 uppercase font-bold tracking-[1px]"><AnimatedNumber value={2.7} prefix="$" suffix="m ROI" decimals={1} /></div>
                   </div>
                   <div className="border-l border-white/20 pl-6">
                     <span className="text-[10px] text-white/40 font-bold uppercase tracking-[2px] block mb-2">Growth Index</span>
                     <div className="text-[30px] md:text-[40px] font-black tracking-[-1px] md:tracking-[-2px] leading-none mb-1 text-white"><AnimatedNumber value={24.0} decimals={1} /></div>
                     <div className="text-[12px] text-[#D4FF00] uppercase font-bold tracking-[1px]"><AnimatedNumber value={3.2} prefix="$" suffix="m VOL" decimals={1} /></div>
                   </div>
                </div>
             </div>

             {/* Right Column Chart */}
             <div className="chart-container relative flex flex-col justify-end z-10">
                <div className="absolute top-0 right-0 text-right">
                   <h5 className="text-[12px] font-bold uppercase tracking-[2px] mb-2 text-[#D4FF00]">Opportunities</h5>
                   <p className="text-[11px] text-white/30 max-w-[160px] ml-auto leading-[1.6]">Where each stroke is a smart contract.</p>
                </div>

                {/* Abstract Bar Chart */}
                <div className="flex items-end justify-between h-48 mt-24 relative">
                   {[-10, 30, 60, 45, 80, 20].map((bar, i) => (
                     <div key={i} className="flex flex-col items-center gap-4 w-full h-full relative group justify-end">
                       <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-white/5 -z-10" />
                       <span className="text-[10px] font-bold text-white/60 mb-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2">{bar > 0 ? bar : ''}</span>
                       <div 
                         className={`chart-bar w-full max-w-[8px] bg-white hover:bg-[#D4FF00] transition-colors`}
                         style={{ height: `${Math.abs(bar)}%` }}
                       />
                       <span className="text-[9px] text-white/40 font-bold uppercase tracking-[1px] mt-2 border-t border-white/20 pt-2 w-full text-center">
                         {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}
                       </span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- Yield Matrices Section --- */}
      <section className="yield-section relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20 border-t border-white/10">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16">
           <div className="overflow-hidden">
              <h2 className="hero-title-line text-[50px] md:text-[90px] font-black tracking-[-2px] md:tracking-[-4px] uppercase leading-none outline-text">Yield<br/><span className="text-white normal-case font-black tracking-[-2px] md:tracking-[-4px] outline-none" style={{ WebkitTextStroke: 0 }}>Matrices</span></h2>
           </div>
           <div className="flex gap-4 mt-8 md:mt-0 w-full md:w-auto justify-end">
              <button 
                 onClick={prevYield}
                 className="border border-white/20 w-12 h-12 flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all">
                 <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              <button 
                 onClick={nextYield}
                 className="border border-white/20 w-12 h-12 flex items-center justify-center hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all">
                 <ArrowRight className="w-5 h-5" />
              </button>
           </div>
         </div>

         <div className="-mx-6 px-6 overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-6" ref={sliderRef}>
             {yieldVaults.map((vault, i) => (
               <div key={i} className="yield-card bg-[#0A0A0A] border border-white/20 p-8 group hover:border-[#D4FF00] transition-colors relative flex flex-col justify-between min-h-[300px] w-full md:w-[calc(33.333%-16px)] shrink-0 snap-center md:snap-start">
                 <div className="absolute top-0 right-10 w-[1px] h-4 bg-white/20 group-hover:bg-[#D4FF00] transition-colors group-hover:h-8" />
               <div className="flex justify-between items-start">
                 <span className="text-[14px] font-bold tracking-[2px]">{vault.pair}</span>
                 <span className={`text-[10px] font-bold tracking-[2px] uppercase ${vault.risk === 'HIGH' ? 'text-[#D4FF00]' : 'text-white/40'}`}>RISK:{vault.risk}</span>
               </div>
               
               <div className="my-10">
                 <div className="text-[10px] text-white/40 uppercase tracking-[2px] mb-2">Current APR</div>
                 <div className="text-[60px] font-black tracking-[-2px] leading-none group-hover:text-[#D4FF00] group-hover:translate-x-2 transition-all"><AnimatedNumber value={vault.apr} decimals={1} suffix="%" /></div>
               </div>

               <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                 <div>
                   <div className="text-[10px] text-white/40 uppercase tracking-[2px] mb-1">Total Value Locked</div>
                   <div className="text-[14px] font-bold"><AnimatedNumber value={vault.tvl} prefix="$" suffix="M" decimals={1} /></div>
                 </div>
                 <button className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-[#D4FF00] group-hover:border-[#D4FF00] group-hover:text-black transition-all">
                   <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </button>
               </div>
             </div>
           ))}
         </div>
      </section>

      {/* --- Defense Terminal Section --- */}
      <section className="terminal-section relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20">
         <div className="bg-black border border-white/20 p-1 md:p-4">
           <div className="border border-white/10 p-6 md:p-12 relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
              {/* Background grid */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L0 20H1V0zM0 0h1v20H0z' fill='%23FFFFFF' fill-rule='evenodd'/%3E%3C/svg%3E\")" }} />
              
              <div className="relative z-10 flex-1 w-full terminal-item">
                 <div className="flex items-center gap-4 mb-12">
                   <div className="w-3 h-3 bg-[#D4FF00] animate-pulse" />
                   <span className="text-[12px] font-bold uppercase tracking-[4px] text-[#D4FF00]">Live Firewall Routing</span>
                 </div>
                 
                 <h3 className="text-[40px] md:text-[60px] font-black tracking-[-2px] uppercase leading-none mb-6">Threat<br/>Neutralized</h3>
                 <p className="text-[11px] text-white/40 uppercase tracking-[2px] leading-[2.5] font-mono">
                   <span className="text-[#D4FF00] mr-2">&gt;</span> BLOCK_ID: 0x8F9B...4A2<br/>
                   <span className="text-[#D4FF00] mr-2">&gt;</span> ANOMALY DETECTED IN MEMPOOL<br/>
                   <span className="text-[#D4FF00] mr-2">&gt;</span> SIGNATURE FLASH_LOAN_ATTACK<br/>
                   <span className="text-[#D4FF00] mr-2">&gt;</span> STATUS: <span className="text-white">REJECTED [99.9% CONFIDENCE]</span>
                 </p>
              </div>

              <div className="relative z-10 flex-1 border-l border-white/10 pl-0 md:pl-12 pt-12 md:pt-0 w-full">
                 <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10">
                    <div className="terminal-item bg-[#0A0A0A] p-8 flex flex-col gap-4 group hover:bg-[#111] transition-colors">
                       <Lock className="w-5 h-5 text-white/40 mb-2 group-hover:text-white" />
                       <div className="flex flex-col">
                         <span className="text-[10px] text-white/40 uppercase tracking-[2px] mb-1">Audits</span>
                         <span className="text-[24px] font-black"><AnimatedNumber value={24} suffix="/7" /></span>
                       </div>
                    </div>
                    <div className="terminal-item bg-[#0A0A0A] p-8 flex flex-col gap-4 group hover:bg-[#111] transition-colors">
                       <Zap className="w-5 h-5 text-[#D4FF00] mb-2 scale-110" />
                       <div className="flex flex-col">
                         <span className="text-[10px] text-white/40 uppercase tracking-[2px] mb-1">Latency</span>
                         <span className="text-[24px] font-black text-[#D4FF00]"><AnimatedNumber value={12} suffix="ms" duration={1.5} /></span>
                       </div>
                    </div>
                    <div className="terminal-item bg-[#0A0A0A] p-8 flex flex-col gap-4 group hover:bg-[#111] transition-colors">
                       <Database className="w-5 h-5 text-white/40 mb-2 group-hover:text-white" />
                       <div className="flex flex-col">
                         <span className="text-[10px] text-white/40 uppercase tracking-[2px] mb-1">Active Nodes</span>
                         <span className="text-[24px] font-black"><AnimatedNumber value={1.4} decimals={1} suffix="K" /></span>
                       </div>
                    </div>
                    <div className="terminal-item bg-[#0A0A0A] p-8 flex flex-col gap-4 group hover:bg-[#111] transition-colors">
                       <Terminal className="w-5 h-5 text-white/40 mb-2 group-hover:text-white" />
                       <div className="flex flex-col">
                         <span className="text-[10px] text-white/40 uppercase tracking-[2px] mb-1">Glob. Uptime</span>
                         <span className="text-[24px] font-black"><AnimatedNumber value={99.9} decimals={1} suffix="%" /></span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
         </div>
      </section>

      {/* --- DeFi Wallet Segment --- */}
      <section className="wallet-sys-section relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20 border-t border-white/10">
        <div className="flex justify-between items-start mb-12 md:mb-16 relative overflow-hidden flex-col md:flex-row gap-6 md:gap-0">
          <div className="flex gap-4">
             <div className="text-[12px] font-bold text-white/30 uppercase tracking-[2px] vertical-text transform rotate-180 h-32 hidden md:block">Wallet/Sys</div>
             <div>
               <h2 className="hero-title-line text-[40px] md:text-[60px] font-black tracking-[-1px] md:tracking-[-2px] uppercase outline-text leading-none mb-6">DeFi<br/><span className="text-white normal-case font-black tracking-[-1px] md:tracking-[-2px] outline-none" style={{ WebkitTextStroke: 0 }}>Wallet</span></h2>
               <p className="text-[12px] md:text-[14px] text-white/40 mb-8 max-w-sm leading-[1.6]">Exploratory mission with DeFi Horizon & navigating through the vast possibilities</p>
             </div>
          </div>
          <button className="w-full md:w-auto border border-white/20 px-8 py-4 text-[10px] font-bold tracking-[2px] uppercase hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all text-center">
            How it works
          </button>
        </div>

        <div className="relative w-full max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-12 md:gap-8">
           {/* Abstract Floating Data Items */}
           <div className="w-full md:w-[50%] flex flex-col relative border-l border-white/10 pl-6 md:pl-10">
              <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[2px] mb-4">DeFi Wallet System</h3>
              <div className="text-[50px] md:text-[80px] font-black tracking-[-2px] md:tracking-[-4px] text-white leading-none mb-12 md:mb-24">+A<span className="text-[#D4FF00]"><AnimatedNumber value={3.7} decimals={1} /></span></div>

              <div className="flex flex-col gap-4 md:gap-6 pr-6 md:pr-0 pb-8 md:pb-0">
                {/* Transaction node 1 */}
                <div className="wallet-node bg-[#0A0A0A] border border-white/20 p-4 md:p-6 md:pr-10 flex items-center justify-between gap-4 md:gap-6 z-20 hover:border-[#D4FF00] hover:scale-[1.02] duration-300 transition-transform cursor-default w-full md:w-[90%] shadow-2xl">
                   <div className="flex items-center gap-4 md:gap-6">
                     <div className="w-8 h-8 md:w-12 md:h-12 border border-[#D4FF00] text-[#D4FF00] flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 -rotate-45" />
                     </div>
                     <div>
                       <div className="text-[9px] md:text-[12px] font-bold uppercase tracking-[1px] md:tracking-[2px] text-white">Sent</div>
                       <div className="text-[8px] md:text-[10px] text-white/40 mt-1 uppercase">Ox332</div>
                     </div>
                   </div>
                   <div className="text-right">
                     <div className="text-[12px] md:text-[16px] font-bold text-[#D4FF00]"><AnimatedNumber value={0.0004568} decimals={7} /></div>
                     <div className="text-[8px] md:text-[10px] text-white/40 mt-1 uppercase font-bold tracking-[1px]">VAREN</div>
                   </div>
                </div>

                {/* Transaction node 2 */}
                <div className="wallet-node bg-[#0A0A0A] border border-white/20 p-4 md:p-6 md:pr-10 flex items-center justify-between gap-4 md:gap-6 z-20 hover:border-white hover:scale-[1.02] duration-300 transition-transform w-full md:w-[90%] shadow-2xl md:ml-6">
                   <div className="flex items-center gap-4 md:gap-6">
                     <div className="w-8 h-8 md:w-12 md:h-12 border border-white/40 text-white/80 flex items-center justify-center shrink-0">
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 rotate-[135deg]" />
                     </div>
                     <div>
                       <div className="text-[9px] md:text-[12px] font-bold uppercase tracking-[1px] md:tracking-[2px] text-white">Received</div>
                       <div className="text-[8px] md:text-[10px] text-white/40 mt-1 uppercase">0x847</div>
                     </div>
                   </div>
                   <div className="text-right">
                     <div className="text-[12px] md:text-[16px] font-bold text-white"><AnimatedNumber value={1.038} decimals={3} /></div>
                     <div className="text-[8px] md:text-[10px] text-white/40 mt-1 uppercase font-bold tracking-[1px]">BANCOR</div>
                   </div>
                </div>
              </div>
           </div>

           {/* Abstract Target Brutalist UI */}
           <div className="relative w-full md:w-[50%] h-[300px] md:h-full min-h-[400px] flex items-center justify-center wallet-node mt-12 md:mt-0 pt-10">
              {/* Outer sharp borders */}
              <div className="absolute inset-0 border border-white/10 scale-100 md:scale-[1.2]" />
              <div className="absolute inset-0 border border-white/5 scale-90 md:scale-[0.8]" />
              
              <div className="absolute top-0 right-1/2 w-[1px] h-full bg-white/10" />
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10" />

              {/* Active Center Area */}
              <div className="relative w-32 h-32 md:w-48 md:h-48 bg-[#0A0A0A] border border-white flex items-center justify-center z-10 group hover:border-[#D4FF00] hover:scale-110 transition-all cursor-pointer">
                 <div className="absolute top-[-10px] left-[-10px] w-5 h-5 border-t-2 border-l-2 border-[#D4FF00]" />
                 <div className="absolute bottom-[-10px] right-[-10px] w-5 h-5 border-b-2 border-r-2 border-[#D4FF00]" />
                 
                 <div className="text-center transform transition-transform group-hover:scale-110 group-hover:-translate-y-2 text-[#D4FF00]">
                    <div className="w-10 h-10 md:w-12 md:h-12 mx-auto border border-[#D4FF00] flex items-center justify-center mb-4 group-hover:bg-[#D4FF00] group-hover:text-black transition-colors text-[#D4FF00]">
                       <Shield className="w-4 h-4 md:w-5 md:h-5 stroke-1" />
                    </div>
                    <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[4px]">Step 01</div>
                 </div>
              </div>

              {/* Connecting abstract lines */}
              <div className="absolute left-[-30%] top-1/2 w-40 h-[1px] bg-white/20 hidden md:block" />
           </div>
        </div>
      </section>

      {/* --- Philosophy / Manifesto --- */}
      <section className="relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20 border-t border-white/10">
         <div className="flex flex-col md:flex-row items-start justify-between gap-12">
            <div className="w-[1px] h-32 bg-[#D4FF00] md:mt-4 hidden md:block" />
            <div className="flex-1">
               <h2 className="text-[30px] md:text-[50px] font-black tracking-[-2px] uppercase leading-[1.1] mb-12">
                 We believe the future of finance is built on <span className="outline-text">mathematical determinism</span> over human trust.
               </h2>
               <div className="flex flex-col gap-8 text-[12px] uppercase tracking-[2px] text-white/40">
                  <p className="max-w-xl hover:text-white transition-colors cursor-default">
                    <span className="text-[#D4FF00] mr-4">01.</span> architecture must be stripped of subjective vulnerabilities. pure state, uncorrupted by intermediaries.
                  </p>
                  <p className="max-w-xl hover:text-white transition-colors cursor-default">
                    <span className="text-[#D4FF00] mr-4">02.</span> risk is not eliminated, it is quantified and isolated within immutable smart contracts.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* --- System Architecture --- */}
      <section className="relative z-10 max-w-[1200px] mx-auto w-full px-6 py-16 md:py-20 border-t border-white/10">
         <div className="flex flex-col mb-12 md:mb-16">
           <h2 className="text-[50px] md:text-[90px] font-black tracking-[-2px] md:tracking-[-4px] uppercase leading-none outline-text">System<br/><span className="text-white normal-case font-black tracking-[-2px] md:tracking-[-4px] outline-none" style={{ WebkitTextStroke: 0 }}>Architecture</span></h2>
           <p className="text-[12px] md:text-[14px] text-white/40 mt-8 max-w-md leading-[1.6]">
             The underlying framework ensures completely trustless execution without centralization vectors.
           </p>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/20 border border-white/20">
            {[
               { title: 'EXECUTION', desc: 'Zero-knowledge rollups processing tens of thousands of transactions per second off-chain while maintaining L1 security guarantees.', stat: '<1s' },
               { title: 'CONSENSUS', desc: 'Byzantine Fault Tolerant consensus engine heavily optimized for latency and throughput without sacrificing decentralization.', stat: 'BFT' },
               { title: 'AVAILABILITY', desc: 'Decentralized data availability layers ensure historical state is permanently accessible and verifiable by any observer.', stat: '100%' }
            ].map((node, i) => (
               <div key={i} className="reveal-text bg-[#0A0A0A] p-10 flex flex-col justify-between min-h-[350px] group hover:bg-[#D4FF00] hover:text-black transition-colors">
                  <div className="text-[10px] font-bold uppercase tracking-[4px] border-b border-white/20 pb-4 group-hover:border-black/20">{node.title} NODE</div>
                  <div className="my-8 text-[12px] leading-[1.8] text-white/50 group-hover:text-black/70">{node.desc}</div>
                  <div className="text-[60px] font-black tracking-[-2px] outline-text group-hover:text-black group-hover:outline-none" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>{node.stat}</div>
               </div>
            ))}
         </div>
      </section>

      {/* --- Modern Brutalist Footer --- */}
      <footer className="relative z-10 w-full mt-20 border-t border-white/20 bg-black pt-20 px-6 md:px-10 pb-8 flex flex-col uppercase tracking-[2px] font-medium overflow-hidden">
         {/* Giant Background Text */}
         <div className="w-full flex justify-center mb-16">
           <h1 className="text-[100px] md:text-[250px] font-black tracking-[-8px] md:tracking-[-16px] leading-[0.7] text-white/5 hover:text-[#D4FF00]/80 transition-colors cursor-default text-center">ORBIT&copy;</h1>
         </div>
         
         <div className="max-w-[1200px] w-full mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 border-t border-white/10 pt-12 pb-12">
            <div className="flex flex-col gap-6 reveal-text">
               <div className="text-[10px] text-[#D4FF00] uppercase tracking-[4px]">Navigation</div>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Home</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Yield Matrices</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Defense System</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Architecture</a>
            </div>
            <div className="flex flex-col gap-6 reveal-text">
               <div className="text-[10px] text-[#D4FF00] uppercase tracking-[4px]">Socials</div>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Twitter // X</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Discord</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">GitHub</a>
               <a href="#" className="text-[12px] text-white/60 hover:text-white transition-colors">Read.cv</a>
            </div>
            <div className="flex flex-col gap-6 md:col-span-2 reveal-text">
               <div className="text-[10px] text-[#D4FF00] uppercase tracking-[4px]">Subscribe to Core</div>
               <p className="text-[11px] text-white/50 leading-relaxed max-w-sm mb-4 shrink-0">Receive high-signal architectural updates and protocol upgrade notices. Zero noise.</p>
               <div className="flex border-b border-white/30 hover:border-[#D4FF00] transition-colors w-full max-w-sm pb-2">
                  <input type="email" placeholder="ENTER EMAIL_ADDRESS" className="bg-transparent border-none outline-none w-full text-[12px] text-white placeholder-white/30 uppercase tracking-[1px]" />
                  <button className="text-[#D4FF00] text-[10px] font-bold tracking-[2px] ml-4 hover:opacity-70">SUBMIT</button>
               </div>
            </div>
         </div>

         <div className="flex flex-col md:flex-row justify-between items-center max-w-[1200px] w-full mx-auto text-[9px] text-white/30 pt-8 border-t border-white/10 reveal-text">
            <div className="font-bold tracking-[3px] text-center md:text-left">&copy; 2026 ORBIT DEFI RESEARCH LABS.<br className="md:hidden" /> ALL RIGHTS RESERVED.</div>
            <div className="flex flex-wrap justify-center gap-6 mt-6 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
               <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
               <a href="#" className="hover:text-white transition-colors">AUDIT REPORTS</a>
            </div>
         </div>
      </footer>
    </div>
  );
}
