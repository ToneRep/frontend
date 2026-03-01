"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  Search,
  Upload,
  FileText,
  Mail,
  HardDrive,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Zap,
  ChevronDown,
} from "lucide-react";
import { getToneProfile } from "./data";

// --- Icons ---
const GmailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path
      fill="#EA4335"
      d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
    />
  </svg>
);

const GoogleDriveIcon = ({ className }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <Image
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUPS20K4nCJmmFdGq-8cDICUhLc1bOyjkqnA&s"
      alt="Google Drive"
      fill
      className="object-contain"
    />
  </div>
);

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

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const SubstackIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.069-4.85.069-3.204 0-3.584-.012-4.849-.069-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

// --- Types ---
type Tab = "me" | "explore";
type ExploreView = "trending" | "search";
type Platform = "X" | "LinkedIn" | "Substack" | "Instagram";

// --- Mock Data ---
const TRENDING_POSTS = [
  {
    id: 1,
    author: "Lenny Rachitsky",
    handle: "@lennysan",
    content:
      "The best product managers don't just manage the product—they manage the narrative. If you can't tell a compelling story about where you're going, no one will follow you. Strategy is storytelling.",
    platform: "Substack" as Platform,
  },
  {
    id: 2,
    author: "Elon Musk",
    handle: "@elonmusk",
    content:
      "First principles thinking is the only way to solve complex problems. Everything else is just analogy.",
    platform: "X" as Platform,
  },
  {
    id: 3,
    author: "Sahil Bloom",
    handle: "@sahilbloom",
    content:
      "The Razor's Edge: When given two choices, choose the one that is more difficult in the short term. In the long run, the hard path becomes the easy path, and the easy path becomes the hard path. Discipline is the bridge between goals and accomplishment.",
    platform: "LinkedIn" as Platform,
  },
  {
    id: 4,
    author: "Packy McCormick",
    handle: "@packyM",
    content:
      "Optimism is a self-fulfilling prophecy. If you believe the future will be better, you're more likely to work to make it so. Pessimism is intellectually lazy; optimism is a competitive advantage.",
    platform: "Substack" as Platform,
  },
  {
    id: 5,
    author: "Justin Welsh",
    handle: "@thejustinwelsh",
    content:
      "Solopreneurship isn't about doing everything yourself. It's about building systems that do the work for you. Automate, delegate, or eliminate. Your time is your most valuable asset—protect it fiercely.",
    platform: "LinkedIn" as Platform,
  },
  {
    id: 6,
    author: "Naval",
    handle: "@naval",
    content:
      "Play long-term games with long-term people. All returns in life, whether in wealth, relationships, or knowledge, come from compound interest.",
    platform: "X" as Platform,
  },
];

// --- Components ---

const ToneProfileCodeblock = ({
  onReset,
  content,
  metadata,
}: {
  onReset: () => void;
  content: string;
  metadata?: {
    title: string | null;
    favicon: string | null;
    description: string | null;
    url: string | null;
  } | null;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xl bg-white text-slate-900 mb-8">
        {/* Scraped Metadata UI */}
        {metadata && (
          <div className="flex items-center space-x-4 px-6 py-4 bg-slate-100 border-b border-slate-200">
            {metadata.favicon && (
              <img
                src={metadata.favicon}
                alt="Favicon"
                className="w-8 h-8 rounded shrink-0 object-contain bg-white p-1 border border-slate-200 shadow-sm"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FF5225] mb-1">
                Scraped + Tone Grabbed
              </p>
              <h3 className="text-sm font-semibold text-slate-900 truncate">
                {metadata.title || metadata.url || "Untitled Page"}
              </h3>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <span className="ml-3 text-xs font-mono text-slate-500">
              tone-profile.xml
            </span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-xs font-medium transition-colors text-slate-700 shadow-sm"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-green-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? "Copied!" : "Copy to Clipboard"}</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-x-auto bg-white max-h-[500px] overflow-y-auto">
          <pre className="font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap">
            {content}
          </pre>
        </div>
      </div>

      {/* Feed into AI Section */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 text-center mb-8">
        <p className="text-sm font-medium text-slate-600 mb-4 uppercase tracking-wide flex items-center justify-center space-x-2">
          <span>Paste this + your draft / AI generated content into:</span>
        </p>
        <div className="flex justify-center space-x-6">
          <div className="flex flex-col items-center space-y-2 group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm group-hover:border-[#FF5225] group-hover:shadow-md transition-all">
              <ChatGPTIcon className="w-6 h-6 text-slate-700 group-hover:text-[#FF5225]" />
            </div>
            <span className="text-xs font-medium text-slate-500 group-hover:text-slate-900">
              ChatGPT
            </span>
          </div>
          <div className="flex flex-col items-center space-y-2 group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm group-hover:border-[#FF5225] group-hover:shadow-md transition-all">
              <ClaudeIcon className="w-6 h-6 text-slate-700 group-hover:text-[#FF5225]" />
            </div>
            <span className="text-xs font-medium text-slate-500 group-hover:text-slate-900">
              Claude
            </span>
          </div>
          <div className="flex flex-col items-center space-y-2 group cursor-pointer">
            <div className="w-12 h-12 bg-white rounded-full border border-slate-200 flex items-center justify-center shadow-sm group-hover:border-[#FF5225] group-hover:shadow-md transition-all">
              <GeminiIcon className="w-6 h-6 text-slate-700 group-hover:text-[#FF5225]" />
            </div>
            <span className="text-xs font-medium text-slate-500 group-hover:text-slate-900">
              Gemini
            </span>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={onReset}
          className="inline-flex items-center space-x-2 text-sm text-slate-500 hover:text-slate-800 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Start Over</span>
        </button>
      </div>
    </motion.div>
  );
};

const LoadingSkeleton = ({
  message = "Analyzing semantic patterns...",
}: {
  message?: string;
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 py-12">
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-blue-100 border-t-[#FF5225] animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#FF5225] animate-pulse" />
          </div>
        </div>
        <p className="text-slate-500 font-medium animate-pulse">{message}</p>
        <p className="text-slate-400 text-sm animate-pulse">
          Creating your prompt...
        </p>
      </div>

      <div className="space-y-3">
        <div className="h-4 bg-slate-100 rounded w-3/4 mx-auto animate-pulse" />
        <div className="h-4 bg-slate-100 rounded w-1/2 mx-auto animate-pulse" />
        <div className="h-4 bg-slate-100 rounded w-5/6 mx-auto animate-pulse" />
      </div>
    </div>
  );
};

// Striped Circle Logo Component (Small)
const StripedLogoSmall = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="50" fill="#FF5225" />
    <path d="M-10 110 L110 -10" stroke="white" strokeWidth="6" />
    <path d="M-20 100 L100 -20" stroke="white" strokeWidth="6" />
    <path d="M0 120 L120 0" stroke="white" strokeWidth="6" />
    <path d="M10 130 L130 10" stroke="white" strokeWidth="6" />
    <path d="M20 140 L140 20" stroke="white" strokeWidth="6" />
    <path d="M30 150 L150 30" stroke="white" strokeWidth="6" />
    <path d="M-30 90 L90 -30" stroke="white" strokeWidth="6" />
    <path d="M-40 80 L80 -40" stroke="white" strokeWidth="6" />
    <path d="M-50 70 L70 -50" stroke="white" strokeWidth="6" />
  </svg>
);

// --- Scrolling Loader Component ---
const AnimatedLoader = () => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      text: "Grabbing content with Firecrawl",
      icon: (
        <span
          className={
            step === 0 ? "inline-block animate-[shake_0.5s_infinite]" : ""
          }
        >
          🔥
        </span>
      ),
      activeColor: "text-orange-500",
    },
    {
      text: "Analyzing Tone",
      icon: (
        <ChatGPTIcon
          className={`w-6 h-6 ml-2 inline-block ${step === 1 ? "animate-spin-slow text-slate-700" : "text-slate-400"}`}
        />
      ),
      activeColor: "text-slate-800",
    },
    {
      text: "Constructing Tone Prompt",
      icon: (
        <StripedLogoSmall
          className={`w-6 h-6 ml-2 inline-block object-contain ${step === 2 ? "animate-[spin_3s_linear_infinite]" : "opacity-60"}`}
        />
      ),
      activeColor: "text-[#FF5225]",
    },
  ];

  useEffect(() => {
    // Stage 1 -> Stage 2 after 1.5s
    const timer1 = setTimeout(() => setStep(1), 1500);
    // Stage 2 -> Stage 3 after 3.5s
    const timer2 = setTimeout(() => setStep(2), 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-64 overflow-hidden relative w-full pointer-events-none select-none">
      {/* Container that shifts up to create the scroll effect */}
      <motion.div
        animate={{ y: -(step * 60) }} // Assuming each row takes about 60px of vertical space
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="flex flex-col items-center justify-center space-y-6 pt-[120px]" // start offset
      >
        {steps.map((s, index) => {
          const isActive = index === step;
          const isPast = index < step;
          const isFuture = index > step;

          return (
            <motion.div
              key={index}
              initial={false}
              animate={{
                scale: isActive ? 1.1 : 0.85,
                opacity: isActive ? 1 : 0.3,
                rotateX: isActive ? 0 : isPast ? 25 : -25,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex items-center justify-center space-x-3 text-center h-[36px]"
              style={{ perspective: 400 }}
            >
              <span
                className={`font-display font-semibold text-2xl tracking-tight transition-colors duration-300 ${
                  isActive ? s.activeColor : "text-slate-500"
                }`}
              >
                {s.text}
              </span>
              <span className="flex items-center text-2xl">{s.icon}</span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8F9FA] to-transparent z-10 pointer-events-none" />
      {/* Subtle top fade */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#F8F9FA] to-transparent z-10 pointer-events-none" />
    </div>
  );
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("me");
  const [exploreView, setExploreView] = useState<ExploreView>("trending");
  const [appState, setAppState] = useState<"idle" | "loading" | "result">(
    "idle",
  );
  const [loadingMessage, setLoadingMessage] = useState(
    "Analyzing semantic patterns...",
  );
  const [searchInput, setSearchInput] = useState("");
  const [searchMode, setSearchMode] = useState<"link" | "text">("link");
  const [metadata, setMetadata] = useState<any>(null);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [generatedContent, setGeneratedContent] = useState("");

  const getDetectedPlatform = (input: string): Platform | null => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("linkedin.com")) return "LinkedIn";
    if (lowerInput.includes("twitter.com") || lowerInput.includes("x.com"))
      return "X";
    if (lowerInput.includes("substack.com")) return "Substack";
    if (lowerInput.includes("instagram.com")) return "Instagram";
    return null;
  };

  const detectedPlatform = getDetectedPlatform(searchInput);

  const handleGenerate = async (
    message: string = "Analyzing semantic patterns...",
    content: string = "",
  ) => {
    setAppState("loading");
    setMetadata(null); // Reset metadata on run

    // If content is provided, set it. Otherwise use a default (for the "ME" tab or generic search)
    if (content) {
      setLoadingMessage(message);
      setGeneratedContent(content);
      setTimeout(() => {
        setAppState("result");
      }, 2000);
    } else if (activeTab === "explore" && exploreView === "search") {
      setLoadingMessage("Scraping and Analyzing with AI...");

      try {
        const payload = {
          url: searchMode === "link" ? searchInput : null,
          text: searchMode === "text" ? searchInput : null,
        };
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
        const res = await fetch(`${apiUrl}/analyze`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) throw new Error("Backend request failed");

        const data = await res.json();
        setLoadingMessage("Creating prompt for user...");
        setTimeout(() => {
          if (data.metadata) {
            setMetadata(data.metadata);
          }
          setGeneratedContent(data.result);
          setAppState("result");
        }, 1000);
      } catch (err) {
        console.error(err);
        setLoadingMessage("Analysis failed. Please check the backend.");
        setTimeout(() => setAppState("idle"), 2000);
      }
    } else {
      // Default content for generic generation (ME tab)
      setLoadingMessage(message);
      setGeneratedContent(getToneProfile("Generic", "post"));
      setTimeout(() => {
        setAppState("result");
      }, 2000);
    }
  };

  const handleReset = () => {
    setAppState("idle");
    setMetadata(null);
    setSearchInput("");
    setLoadingMessage("Analyzing semantic patterns...");
    setSearchMode("link");
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setAppState("idle");
  };

  const toggleDropdown = (id: number) => {
    if (activeDropdown === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    if (activeDropdown !== null) {
      document.addEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [activeDropdown]);

  const getPlatformIcon = (
    platform: Platform,
    className: string = "w-4 h-4",
  ) => {
    switch (platform) {
      case "X":
        return <XIcon className={className} />;
      case "LinkedIn":
        return <LinkedInIcon className={className} />;
      case "Substack":
        return <SubstackIcon className={className} />;
      case "Instagram":
        return <InstagramIcon className={className} />;
      default:
        return null;
    }
  };

  const getPlatformColor = (platform: Platform) => {
    switch (platform) {
      case "X":
        return "bg-slate-900 text-white";
      case "LinkedIn":
        return "bg-[#0077B5] text-white";
      case "Substack":
        return "bg-[#FF6719] text-white";
      case "Instagram":
        return "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white";
      default:
        return "bg-slate-100 text-slate-500";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-body text-slate-900 selection:bg-[#FF5225] selection:text-white">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link
              href="/"
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <StripedLogoSmall className="w-10 h-10 group-hover:rotate-90 transition-transform duration-500" />
              <span className="font-display font-bold text-2xl tracking-tight text-slate-900">
                ToneRep
              </span>
            </Link>
            <div className="flex items-center space-x-6">
              <Link
                href="/how-it-works"
                className="hidden md:block font-mono text-xs text-slate-500 uppercase tracking-wider hover:text-[#FF5225] transition-colors"
              >
                How it Works
              </Link>
              <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                <User className="w-5 h-5 text-slate-600" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tab Navigation - Themed */}
        <div className="flex justify-center mb-16">
          <div className="relative flex space-x-12 border-b-2 border-slate-200 px-8">
            <button
              onClick={() => handleTabChange("me")}
              className={`pb-4 text-lg font-display font-bold tracking-wide transition-all duration-300 relative ${
                activeTab === "me"
                  ? "text-slate-900"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              ME
              {activeTab === "me" && (
                <motion.div
                  layoutId="main-tab"
                  className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-[#FF5225]"
                />
              )}
            </button>
            <button
              onClick={() => handleTabChange("explore")}
              className={`pb-4 text-lg font-display font-bold tracking-wide transition-all duration-300 relative ${
                activeTab === "explore"
                  ? "text-slate-900"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              EXPLORE
              {activeTab === "explore" && (
                <motion.div
                  layoutId="main-tab"
                  className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-[#FF5225]"
                />
              )}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {appState === "loading" ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex-1 w-full max-w-5xl mx-auto flex flex-col items-center justify-center">
                  <AnimatedLoader />
                </div>
              </motion.div>
            ) : appState === "result" ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ToneProfileCodeblock
                  onReset={handleReset}
                  content={generatedContent}
                  metadata={metadata}
                />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.05 }}
              >
                {activeTab === "me" ? (
                  // "ME" TAB CONTENT
                  <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-10">
                      <h2 className="font-display font-bold text-4xl text-slate-900 mb-3">
                        ANALYZE YOUR VOICE
                      </h2>
                      <p className="text-slate-500 text-lg font-light">
                        Connect some human sample, and we&apos;ll give you your
                        tone to use anywhere.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <button className="group flex items-center justify-center space-x-3 p-5 bg-white border border-slate-200 rounded-xl hover:border-[#FF5225] hover:shadow-lg transition-all duration-200">
                        <div className="p-2 bg-red-50 rounded-lg group-hover:bg-red-100 transition-colors">
                          <GmailIcon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-slate-700">
                          Scan Gmail Outbound
                        </span>
                      </button>
                      <button className="group flex items-center justify-center space-x-3 p-5 bg-white border border-slate-200 rounded-xl hover:border-[#FF5225] hover:shadow-lg transition-all duration-200">
                        <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                          <GoogleDriveIcon className="w-5 h-5" />
                        </div>
                        <span className="font-medium text-slate-700">
                          Google Drive
                        </span>
                      </button>
                    </div>

                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-10 text-center bg-white hover:bg-slate-50 hover:border-[#FF5225] transition-all cursor-pointer mb-10 group">
                      <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#FF5225]/10 transition-colors">
                        <Upload className="w-7 h-7 text-slate-400 group-hover:text-[#FF5225] transition-colors" />
                      </div>
                      <p className="text-base font-medium text-slate-900">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-slate-500 mt-1 font-mono">
                        TXT, PDF, or DOCX (max 10MB)
                      </p>
                    </div>

                    <button
                      onClick={() => handleGenerate()}
                      className="w-full py-5 bg-[#FF5225] hover:bg-[#E64A1F] text-white rounded-full font-display font-bold text-lg tracking-wide shadow-xl shadow-[#FF5225]/20 transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99]"
                    >
                      GENERATE TONE PROFILE
                    </button>
                  </div>
                ) : (
                  // "EXPLORE" TAB CONTENT
                  <div className="space-y-10">
                    <div className="text-center mb-12">
                      <h2 className="font-display font-bold text-4xl text-slate-900 mb-3">
                        ANALYZE ANOTHER VOICE
                      </h2>
                      <p className="text-slate-500 text-lg font-light">
                        Paste a link or text, and we&apos;ll teach the AI to
                        write exactly like them.
                      </p>
                    </div>

                    {/* Sub-nav for Explore */}
                    <div className="flex items-center justify-center space-x-8 border-b border-slate-200 pb-1 mb-8">
                      <button
                        onClick={() => setExploreView("trending")}
                        className={`pb-3 text-sm font-bold uppercase tracking-wider transition-colors relative ${
                          exploreView === "trending"
                            ? "text-[#FF5225]"
                            : "text-slate-400 hover:text-slate-800"
                        }`}
                      >
                        Trending
                        {exploreView === "trending" && (
                          <motion.div
                            layoutId="explore-underline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF5225]"
                          />
                        )}
                      </button>
                      <button
                        onClick={() => setExploreView("search")}
                        className={`pb-3 text-sm font-bold uppercase tracking-wider transition-colors relative ${
                          exploreView === "search"
                            ? "text-[#FF5225]"
                            : "text-slate-400 hover:text-slate-800"
                        }`}
                      >
                        Search
                        {exploreView === "search" && (
                          <motion.div
                            layoutId="explore-underline"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF5225]"
                          />
                        )}
                      </button>
                    </div>

                    {exploreView === "trending" ? (
                      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {TRENDING_POSTS.map((post) => (
                          <div
                            key={post.id}
                            className="break-inside-avoid bg-white p-6 rounded-xl border border-slate-200 hover:shadow-xl hover:border-[#FF5225]/30 transition-all duration-300 group relative"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-700 font-display">
                                  {post.author[0]}
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-slate-900">
                                    {post.author}
                                  </div>
                                  <div className="text-xs text-slate-500 font-mono">
                                    {post.handle}
                                  </div>
                                </div>
                              </div>
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded flex items-center space-x-1 ${getPlatformColor(post.platform)}`}
                              >
                                {getPlatformIcon(post.platform, "w-3 h-3")}
                                <span>{post.platform}</span>
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-body">
                              {post.content}
                            </p>

                            {/* Dropdown Button */}
                            <div className="relative">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleDropdown(post.id);
                                }}
                                className="w-full py-2.5 flex items-center justify-center space-x-2 bg-slate-50 hover:bg-[#FF5225] hover:text-white text-slate-900 text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 hover:border-[#FF5225] transition-all duration-200"
                              >
                                <Zap className="w-3.5 h-3.5" />
                                <span>Grab Tone</span>
                                <ChevronDown className="w-3.5 h-3.5 ml-1" />
                              </button>

                              {/* Dropdown Menu */}
                              <AnimatePresence>
                                {activeDropdown === post.id && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-slate-200 z-20 overflow-hidden"
                                  >
                                    <button
                                      onClick={() =>
                                        handleGenerate(
                                          "Analyzing post tone...",
                                          getToneProfile(post.author, "post"),
                                        )
                                      }
                                      className="w-full px-4 py-3 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#FF5225] transition-colors border-b border-slate-100"
                                    >
                                      Grab Post Tone
                                    </button>
                                    <button
                                      onClick={() =>
                                        handleGenerate(
                                          "Looking at author's posts...",
                                          getToneProfile(post.author, "author"),
                                        )
                                      }
                                      className="w-full px-4 py-3 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#FF5225] transition-colors"
                                    >
                                      Grab Author Tone
                                    </button>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="max-w-2xl mx-auto pt-4">
                        {/* Search Mode Toggle */}
                        <div className="flex flex-col items-center justify-center mb-8">
                          <div className="bg-slate-100 p-1 rounded-lg inline-flex mb-6">
                            <button
                              onClick={() => setSearchMode("link")}
                              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                                searchMode === "link"
                                  ? "bg-white text-[#FF5225] shadow-sm"
                                  : "text-slate-500 hover:text-slate-700"
                              }`}
                            >
                              Link / Profile
                            </button>
                            <button
                              onClick={() => setSearchMode("text")}
                              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                                searchMode === "text"
                                  ? "bg-white text-[#FF5225] shadow-sm"
                                  : "text-slate-500 hover:text-slate-700"
                              }`}
                            >
                              Raw Text
                            </button>
                          </div>

                          {/* Instructions Badge */}
                          <div className="relative group overflow-hidden rounded-full p-[2px]">
                            {/* Animated Glowing Gradient Border */}
                            <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FFD5C2_0%,#FF5225_50%,#FFD5C2_100%)] opacity-80" />

                            {/* Inner Content */}
                            <div className="relative flex items-center bg-white px-5 py-2.5 rounded-full z-10 shadow-sm border border-transparent">
                              <span className="text-sm font-medium text-slate-700 mr-2.5">
                                Paste a
                              </span>
                              <div className="flex items-center space-x-2 mr-2.5 opacity-90">
                                <XIcon className="w-[15px] h-[15px] text-slate-800" />
                                <LinkedInIcon className="w-4 h-4 text-[#0A66C2]" />
                                <SubstackIcon className="w-4 h-4 text-[#FF6719]" />
                              </div>
                              <span className="text-sm font-medium text-slate-700">
                                post / article link for me to tone-grab!
                              </span>
                            </div>
                          </div>
                        </div>

                        {searchMode === "link" ? (
                          <div className="relative mb-8">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                              <Search className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                              type="text"
                              value={searchInput}
                              onChange={(e) => setSearchInput(e.target.value)}
                              className="block w-full pl-11 pr-12 py-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF5225]/20 focus:border-[#FF5225] transition-all font-body"
                              placeholder="@username or paste a link (e.g., linkedin.com/in/name)"
                            />
                            {detectedPlatform && (
                              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                <div
                                  className={`p-1.5 rounded-md ${getPlatformColor(detectedPlatform)}`}
                                >
                                  {getPlatformIcon(detectedPlatform, "w-4 h-4")}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="relative mb-8">
                            <textarea
                              className="block w-full p-4 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF5225]/20 focus:border-[#FF5225] transition-all min-h-[160px] resize-none font-body"
                              placeholder="Paste a raw writing sample here..."
                            />
                            <div className="absolute bottom-3 right-3 flex space-x-2">
                              <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-lg hover:bg-slate-100">
                                <Upload className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() => handleGenerate()}
                          className="w-full py-5 bg-slate-900 hover:bg-[#FF5225] text-white rounded-full font-display font-bold text-lg tracking-wide shadow-xl transition-all duration-200 transform hover:scale-[1.01] active:scale-[0.99]"
                        >
                          ANALYZE TONE
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
