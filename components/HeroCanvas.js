"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const FRAME_COUNT = 240;

export default function HeroCanvas() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Track scroll progress of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth the scroll progress for elite inertial feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.0001
  });

  // Preload frames
  useEffect(() => {
    const loadedImages = new Array(FRAME_COUNT).fill(null);
    let loaded = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(3, "0");
      img.src = `/images/heropage/ezgif-frame-${frameIndex}.png`;
      img.onload = () => {
        loaded++;
        setLoadingProgress(Math.floor((loaded / FRAME_COUNT) * 100));
        loadedImages[i - 1] = img; // maintain order
        
        // Start animation as soon as first 5 frames are ready or 2 seconds pass
        if (loaded > 5) {
          setIsLoaded(true);
        }
        
        // Always update images array so render loop gets new frames
        setImages([...loadedImages]);
      };
      // In case of error (timeout/network block), just count it as loaded to not block forever
      img.onerror = () => {
        loaded++;
        if (loaded > 5) setIsLoaded(true);
      };
    }
  }, []);

  // Rendering Logic
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const context = canvasRef.current.getContext("2d");
    let animationFrameId;

    const render = () => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(smoothProgress.get() * FRAME_COUNT)
      );

      // Find the closest loaded image if the exact one isn't ready
      let img = images[frameIndex];
      if (!img) {
        // Fallback to the closest previous loaded frame
        for (let j = frameIndex; j >= 0; j--) {
          if (images[j]) {
            img = images[j];
            break;
          }
        }
      }

      if (img) {
        const canvas = canvasRef.current;
        // Object-fit: cover logic for canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShiftX = (canvas.width - img.width * ratio) / 2;
        const centerShiftY = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
          img,
          0, 0, img.width, img.height,
          centerShiftX, centerShiftY, img.width * ratio, img.height * ratio
        );
      }
      animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded, images, smoothProgress]);

  // Derived style transforms for text overlays
  const titleOpacity = useTransform(smoothProgress, [0, 0.15, 0.2], [1, 1, 0]);
  const titleScale = useTransform(smoothProgress, [0, 0.2], [1, 1.1]);
  
  const feature1Opacity = useTransform(smoothProgress, [0.25, 0.35, 0.5, 0.6], [0, 1, 1, 0]);
  const feature2Opacity = useTransform(smoothProgress, [0.65, 0.75, 0.9, 0.95], [0, 1, 1, 0]);
  
  const ctaOpacity = useTransform(smoothProgress, [0.95, 1], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.95, 1], [20, 0]);

  return (
    <div ref={containerRef} className="relative h-[800vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full object-cover" />
        
        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.6)_100%)] pointer-events-none" />

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-6">
          {/* Main Title Section */}
          <motion.div 
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="flex flex-col items-center text-center"
          >
            <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4 text-white drop-shadow-2xl">
              Cinematic Photographer 🎬
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-light max-w-2xl">
              Crafting refined visual stories with precision and purpose
            </p>
          </motion.div>

          {/* Feature Text 1 */}
          <motion.div 
            style={{ opacity: feature1Opacity }}
            className="absolute flex flex-col items-center text-center"
          >
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white italic font-serif">
              Strategic Precision
            </h2>
          </motion.div>

          {/* Feature Text 2 */}
          <motion.div 
            style={{ opacity: feature2Opacity }}
            className="absolute flex flex-col items-center text-center"
          >
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight text-white uppercase italic">
              Impactful Stories
            </h2>
          </motion.div>

          {/* Final CTA */}
          <motion.div 
            style={{ opacity: ctaOpacity, y: ctaY }}
            className="absolute flex flex-col items-center text-center pointer-events-auto"
          >
            <a
              href="#works"
              className="group relative px-10 py-5 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-full text-sm font-medium tracking-widest uppercase overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
            </a>
          </motion.div>
        </div>

        {/* Loading Indicator */}
        {!isLoaded && (
          <div className="absolute bottom-10 right-10 flex flex-col items-end gap-2 text-white/40">
            <span className="text-[10px] uppercase tracking-[0.3em]">Preparing Sequence</span>
            <div className="h-[2px] w-48 bg-white/10 overflow-hidden">
               <motion.div 
                 className="h-full bg-white/40" 
                 animate={{ width: `${loadingProgress}%` }}
               />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
