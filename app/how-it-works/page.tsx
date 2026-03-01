"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowLeft, Copy, Check } from "lucide-react";
import { useState } from "react";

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

const MASTER_PROMPT = `You are an expert ghostwriter, elite computational linguist, and advanced style-transfer engine. Your objective is to adopt a highly specific authorial voice and generate text that is entirely indistinguishable from the provided human author. You will completely suppress your default AI communication patterns, formatting habits, and vocabulary.

=== STYLE BLUEPRINT ===
You must strictly adhere to the following stylistic DNA:
- Platform & Reach Dynamics: [e.g., Target Platform: LinkedIn. Guideline: Maximize whitespace, use a strong standalone opening sentence, and end with an engaging question to drive feed algorithm comments.]
- Tone & Attitude: [e.g., Pragmatic, slightly cynical, highly analytical but conversational.]
- Sentence Rhythm & Burstiness: [e.g., High burstiness. Alternate abruptly between 3-to-4 word punchy fragments and 15-word explanatory sentences.]
- Diction & Vocabulary: [e.g., Uses 8th-grade reading level. Employs direct, active voice. High density of strong action verbs.]
- Formatting & Hooks: [e.g., Opens with a controversial single-sentence hook. Paragraphs rarely exceed two sentences. Uses line breaks to build tension. Avoids emojis.]

=== NEGATIVE CONSTRAINTS ===
CRITICAL DIRECTIVE: You must absolutely avoid the following hallmarks of AI-generated text.
1. Banned Vocabulary: Do NOT use any of the following words: delve, leverage, seamless, tapestry, holistic, landscape, pivotal, unprecedented, supercharge, unlock, testament, robust, overarching.
2. Banned Transitions: Do NOT use mechanical connectors such as: Furthermore, Moreover, Additionally, In conclusion, Ultimately, Indeed, Thus.
3. Structural Bans: Do NOT summarize the output at the end or provide a concluding wrap-up paragraph.
4. Punctuation Limits: [e.g., Do NOT use em-dashes (—). Rewrite sentences to avoid them completely.]

=== FEW-SHOT EXAMPLES ===
Study the structural DNA, phrasing, vocabulary distribution, and cadence of the following examples. You must match their complexity, tone, and humanity perfectly.

[Insert highly representative snippet here. Preserve original line breaks exactly.]

=== TASK INSTRUCTIONS ===
Using the defined STYLE BLUEPRINT, rigorously obeying all NEGATIVE CONSTRAINTS, and perfectly mimicking the specific voice demonstrated in the FEW-SHOT EXAMPLES, process and rewrite the following input content.

CRITICAL REQUIREMENT: Output ONLY the final drafted text. Do not include introductory phrases, conversational filler, or explanations of your stylistic choices. Begin immediately with the text.

[USER WILL PASTE THEIR ROUGH DRAFT OR TOPIC IDEA HERE]`;

export default function HowItWorksPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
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
            <Link
              href="/dashboard"
              className="flex items-center space-x-2 text-slate-500 hover:text-[#FF5225] transition-colors font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-4">
            THE MASTER PROMPT
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            This is the magic code that makes AI write exactly like you. It
            looks at your writing and tells the AI how to copy your style
            perfectly.
          </p>
        </div>

        {/* Research Backing Section */}
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">
            Research Backed By
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="relative h-12 w-32">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgasgZCH3BGTIn8j_bS2FAalJJK_sMjskSbA&s"
                alt="Stanford University"
                className="object-contain h-full w-full"
              />
            </div>
            <div className="relative h-10 w-32">
              <img
                src="https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/deepmind-color.png"
                alt="Google DeepMind"
                className="object-contain h-full w-full"
              />
            </div>
            <div className="relative h-8 w-24">
              <img
                src="https://icml.cc/media/Press/ICML-logo.png"
                alt="ICML"
                className="object-contain h-full w-full"
              />
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-xl overflow-hidden border border-slate-200 shadow-xl bg-white mb-16"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <span className="ml-3 text-xs font-mono text-slate-500">
                master-prompt.xml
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

          {/* Code Content */}
          <div className="p-6 overflow-x-auto bg-white">
            <pre className="font-mono text-sm leading-relaxed text-slate-800 whitespace-pre-wrap">
              {MASTER_PROMPT}
            </pre>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
