"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronDown, ArrowUpRight, Camera, Video, MonitorPlay } from "lucide-react";
import HeroCanvas from "@/components/HeroCanvas";

// =============================
// PRELOADER
// =============================
function Preloader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
    >
      <div className="overflow-hidden">
        <motion.h1
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-4xl md:text-6xl font-bold tracking-widest text-white/90"
        >
          SHADHIL
        </motion.h1>
      </div>
    </motion.div>
  );
}

// =============================
// NAVBAR
// =============================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 2.2, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "bg-black/50 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-6"
      } px-6 md:px-12 flex items-center justify-between`}
    >
      <div className="text-xl font-bold tracking-[0.3em] uppercase text-white/90 hover:text-white transition-colors cursor-pointer">
        SHADHIL
      </div>
      <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-white/60">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#works" className="hover:text-white transition-colors">Work</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </nav>
    </motion.header>
  );
}



// =============================
// ABOUT
// =============================
function About() {
  return (
    <section id="about" className="relative min-h-screen py-32 px-6 md:px-20 z-20 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full md:w-1/2 aspect-[4/5] relative rounded-[2rem] overflow-hidden group"
        >
          <Image
            src="/images/profile photo/IMG_0243 (1).jpg.jpeg"
            alt="Shadhil Profile"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 z-0"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900/40 to-transparent z-10 pointer-events-none"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2 flex flex-col"
        >
          <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-6">About Me</h2>
          <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
            Built to stand out.
          </h3>
          <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
            <p>
              Professional photographer, videographer, and digital creator crafting refined visual stories with precision and purpose. 
              I blend cinematic aesthetics with strategic storytelling to create impactful, modern content that elevates brands and connects with audiences.
            </p>
            <p>
              Focused on detail, driven by creativity—built to stand out.
            </p>
          </div>
          
          <div className="mt-12 flex gap-12 text-center md:text-left">
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-white">1+</h3>
              <p className="text-white/40 text-xs uppercase tracking-[0.2em] mt-2">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-white">10+</h3>
              <p className="text-white/40 text-xs uppercase tracking-[0.2em] mt-2">Projects Completed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =============================
// WORKS
// =============================
function Works() {
  const [filter, setFilter] = useState("all");

  const worksData = [
    // Food Photography
    { id: 1, title: "Gourmet Story", category: "food", src: "/images/PHPTOGRAPHY/food photography/DSC09539.jpg" },
    { id: 2, title: "Spice & Soul", category: "food", src: "/images/PHPTOGRAPHY/food photography/biriyani.jpg" },
    // Model Photography
    { id: 3, title: "Modern Portrait", category: "model", src: "/images/PHPTOGRAPHY/model photography/IMG_20250607_180042_149.jpg.jpeg" },
    { id: 4, title: "Urban Vision", category: "model", src: "/images/PHPTOGRAPHY/model photography/IMG_20250607_180045_351.jpg.jpeg" },
    { id: 5, title: "Studio Series", category: "model", src: "/images/PHPTOGRAPHY/model photography/IMG_20250607_180131_406.jpg.jpeg" },
    // Product Photography
    { id: 6, title: "Minimal Product", category: "product", src: "/images/PHPTOGRAPHY/product photography/IMG_0173.JPG.jpeg" },
    { id: 7, title: "Product Detail", category: "product", src: "/images/PHPTOGRAPHY/product photography/IMG_0174.JPG.jpeg" },
    { id: 8, title: "Elegance", category: "model", src: "/images/PHPTOGRAPHY/model photography/IMG_20250607_180054_050.jpg.jpeg" },
  ];

  const filteredWorks = filter === "all" 
    ? worksData 
    : worksData.filter(work => work.category === filter);

  const categories = [
    { key: "all", label: "All" },
    { key: "food", label: "Food Photography" },
    { key: "model", label: "Model Photography" },
    { key: "product", label: "Product Photography" },
  ];

  return (
    <section id="works" className="min-h-screen px-10 py-32 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mb-16"
      >
        <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-4 text-center md:text-left">Portfolio</h2>
        <h3 className="text-4xl md:text-6xl font-bold text-center md:text-left mb-12">Selected Work</h3>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-6 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-all duration-300 border ${
                filter === cat.key 
                  ? "bg-white text-black border-white" 
                  : "bg-transparent text-white/40 border-white/10 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        <AnimatePresence mode="popLayout">
          {filteredWorks.map((work, i) => (
            <motion.div
              layout
              key={work.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ scale: 1.04 }}
              className="group relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900 border border-white/5"
            >
              <Image
                src={work.src}
                alt={work.title}
                fill
                className="object-cover transition duration-700 opacity-80 group-hover:opacity-100 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-white/50 text-[10px] uppercase tracking-widest mb-2">
                  {categories.find(c => c.key === work.category)?.label}
                </span>
                <h4 className="text-white text-xl font-bold">{work.title}</h4>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

// =============================
// SKILLS
// =============================
function Skills() {
  const skills = [
    { name: "Adobe Photoshop", logo: "/images/software logos/photoshop.jpeg" },
    { name: "Adobe Illustrator", logo: "/images/software logos/Adobe Ai.jpeg" },
    { name: "Adobe After Effects", logo: "/images/software logos/abobe Ae.jpeg" },
    { name: "Adobe Lightroom", logo: "/images/software logos/lightroom.jpeg" },
    { name: "Canva", logo: "/images/software logos/canva.jpeg" },
  ];

  return (
    <section id="skills" className="min-h-screen px-10 py-32 bg-neutral-950 border-y border-white/5">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-4">Software</h2>
        <h3 className="text-4xl md:text-6xl font-bold">Capabilities</h3>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="group relative px-8 py-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative z-10 flex items-center gap-5">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-500">
                <Image
                  src={skill.logo}
                  alt={skill.name}
                  fill
                  className="object-contain opacity-60 group-hover:opacity-100"
                />
              </div>
              <span className="text-base font-bold tracking-wide text-white/80 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// =============================
// CONTACT
// =============================
function Contact() {
  const socialLinks = [
    { name: "Instagram", link: "https://www.instagram.com/mhmdshadhil/" },
    { name: "GitHub", link: "https://github.com/shafx11" },
    { name: "LinkedIn", link: "https://www.linkedin.com/in/mhmd-shadhil-640049403/" },
    { name: "X (Twitter)", link: "https://x.com/sha_fx_" },
    { name: "Behance", link: "https://www.behance.net/mhmdshadhil" },
  ];

  return (
    <section id="contact" className="min-h-screen px-6 py-32 flex items-center justify-center relative overflow-hidden bg-black">
      
      {/* Dynamic Background Glows */}
      <div className="absolute w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full top-[-10%] left-[-10%] animate-pulse pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-white/[0.03] blur-[100px] rounded-full bottom-[-10%] right-[-10%] animate-pulse pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center z-10 max-w-3xl mx-auto"
      >
        <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-8">Get In Touch</h2>
        <h3 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
          Let’s Create Something <span className="italic font-serif opacity-60">Cinematic.</span>
        </h3>

        <p className="text-white/40 mb-12 text-lg font-light">
          Available for freelance photography & videography work worldwide.
        </p>

        <a 
          href="mailto:mhmdshadhil@gmail.com" 
          className="inline-block text-2xl md:text-3xl font-light text-white hover:text-white/70 transition-colors mb-16 border-b border-white/10 pb-2"
        >
          mhmdshadhil@gmail.com
        </a>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {socialLinks.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              target="_blank"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-between px-8 py-5 rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-xl hover:bg-white hover:text-black transition-all duration-300 group"
            >
              <span className="text-sm font-bold tracking-widest uppercase">{item.name}</span>
              <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// =============================
// ROOT HOME COMPONENT
// =============================
export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      <main className={`relative transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <Navbar />
        <HeroCanvas />
        <About />
        <Works />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
