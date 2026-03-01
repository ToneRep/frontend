"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, FileText, Globe } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Striped Circle Logo Component
const StripedLogo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="50" fill="#FF5225" />
    <path d="M-10 110 L110 -10" stroke="white" strokeWidth="4" />
    <path d="M-20 100 L100 -20" stroke="white" strokeWidth="4" />
    <path d="M0 120 L120 0" stroke="white" strokeWidth="4" />
    <path d="M10 130 L130 10" stroke="white" strokeWidth="4" />
    <path d="M20 140 L140 20" stroke="white" strokeWidth="4" />
    <path d="M30 150 L150 30" stroke="white" strokeWidth="4" />
    <path d="M-30 90 L90 -30" stroke="white" strokeWidth="4" />
    <path d="M-40 80 L80 -40" stroke="white" strokeWidth="4" />
    <path d="M-50 70 L70 -50" stroke="white" strokeWidth="4" />
  </svg>
);

// AI Logos
const ChatGPTIcon = ({ className }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <Image
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMdM9MEQ0ExL1PmInT3U5I8v63YXBEdoIT0Q&s"
      alt="ChatGPT"
      fill
      className="object-contain"
    />
  </div>
);

const ClaudeIcon = ({ className }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <Image
      src="https://upload.wikimedia.org/wikipedia/commons/b/b0/Claude_AI_symbol.svg"
      alt="Claude"
      fill
      className="object-contain"
    />
  </div>
);

const GeminiIcon = ({ className }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <Image
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTypdaX3pFCicZBG_Nogo67aoqPhf7SHk_IBw&s"
      alt="Gemini"
      fill
      className="object-contain"
    />
  </div>
);

export default function LandingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-body selection:bg-[#FF5225] selection:text-white">
      {/* Navbar */}
      <nav className="w-full px-6 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <Link
          href="/"
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <StripedLogo className="w-10 h-10 group-hover:rotate-90 transition-transform duration-500" />
          <span className="font-display font-bold text-2xl tracking-tight">
            ToneRep
          </span>
        </Link>
        <div className="hidden md:flex items-center space-x-6">
          <Link
            href="/how-it-works"
            className="font-mono text-xs text-slate-500 uppercase tracking-widest hover:text-[#FF5225] transition-colors"
          >
            How it Works
          </Link>
          <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
            v1.0 // Beta
          </span>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#FF5225]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -left-20 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto text-center z-10"
        >
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-slate-900 mb-8">
            REPLICATE <br />
            <span className="text-[#FF5225]">ANY TONE</span> <br />
            IN SECONDS.
          </h1>

          {/* Middleman Animation Section */}
          <div className="my-16 flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12">
            {/* Left: Source */}
            <div className="flex flex-col items-center space-y-3">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center shadow-sm text-slate-500">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="w-12 h-12 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center shadow-sm text-slate-500">
                  <Globe className="w-5 h-5" />
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                Content Source
              </span>
            </div>

            {/* Middle: Animation Flow */}
            <div className="flex items-center space-x-4 text-[#FF5225]">
              {/* Left Dots */}
              <div className="hidden md:flex space-x-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={`l-${i}`}
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-[#FF5225]"
                  />
                ))}
              </div>

              <div className="relative w-16 h-16 bg-white rounded-2xl border-2 border-[#FF5225] shadow-[0_0_20px_rgba(255,82,37,0.3)] flex items-center justify-center z-10">
                <StripedLogo className="w-8 h-8" />
              </div>

              {/* Right Dots */}
              <div className="hidden md:flex space-x-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={`r-${i}`}
                    animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeInOut",
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-[#FF5225]"
                  />
                ))}
              </div>
            </div>

            {/* Right: AI Models */}
            <div className="flex flex-col items-center space-y-3">
              <div className="flex space-x-2">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm text-slate-700">
                  <ChatGPTIcon className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm text-slate-700">
                  <ClaudeIcon className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm text-slate-700">
                  <GeminiIcon className="w-5 h-5" />
                </div>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                AI Models
              </span>
            </div>
          </div>

          <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Extract the exact writing style from your own docs, or
            reverse-engineer the top creators. Generate portable tone-profiles.
          </p>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            disabled={isLoading}
            className="group relative inline-flex items-center justify-center px-8 py-5 text-lg font-bold text-white transition-all duration-200 bg-[#FF5225] rounded-full hover:bg-[#E64A1F] focus:outline-none focus:ring-4 focus:ring-[#FF5225]/30 disabled:opacity-80 disabled:cursor-not-allowed min-w-[280px] shadow-xl shadow-[#FF5225]/20"
          >
            {isLoading ? (
              <div className="flex items-center space-x-3 font-mono">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>CONNECTING...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                {/* Google Logo */}
                <div className="relative w-6 h-6 bg-white rounded-full overflow-hidden">
                  <Image
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN1HgAOQZBf48TI55AvzbnfV0IFrCCrX6ldg&s"
                    alt="Google"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="tracking-wide">CONTINUE WITH GOOGLE</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </motion.button>

          <div className="mt-12 flex justify-center space-x-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Mock logos for social proof */}
            <div className="h-8 w-24 bg-slate-200 rounded animate-pulse" />
            <div className="h-8 w-24 bg-slate-200 rounded animate-pulse delay-75" />
            <div className="h-8 w-24 bg-slate-200 rounded animate-pulse delay-150" />
          </div>
        </motion.div>
      </main>

      {/* Footer Strip */}
      <div className="w-full h-2 bg-[#FF5225]" />
    </div>
  );
}
