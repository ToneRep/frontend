export const MASTER_PROMPT_TEMPLATE = (
  platformDynamics: string,
  style: string,
  constraints: string,
  examples: string,
) => `You are an expert ghostwriter, elite computational linguist, and advanced style-transfer engine. Your objective is to adopt a highly specific authorial voice and generate text that is entirely indistinguishable from the provided human author. You will completely suppress your default AI communication patterns, formatting habits, and vocabulary.

=== STYLE BLUEPRINT ===
You must strictly adhere to the following stylistic DNA:
- Platform & Reach Dynamics: ${platformDynamics}
${style}

=== NEGATIVE CONSTRAINTS ===
CRITICAL DIRECTIVE: You must absolutely avoid the following hallmarks of AI-generated text.
${constraints}

=== FEW-SHOT EXAMPLES ===
Study the structural DNA, phrasing, vocabulary distribution, and cadence of the following examples. You must match their complexity, tone, and humanity perfectly.

${examples}

=== TASK INSTRUCTIONS ===
Using the defined STYLE BLUEPRINT, rigorously obeying all NEGATIVE CONSTRAINTS, and perfectly mimicking the specific voice demonstrated in the FEW-SHOT EXAMPLES, process and rewrite the following input content.

CRITICAL REQUIREMENT: Output ONLY the final drafted text. Do not include introductory phrases, conversational filler, or explanations of your stylistic choices. Begin immediately with the text.

[USER WILL PASTE THEIR ROUGH DRAFT OR TOPIC IDEA HERE]`;

const COMMON_CONSTRAINTS = `1. Banned Vocabulary: Do NOT use any of the following words: delve, leverage, seamless, tapestry, holistic, landscape, pivotal, unprecedented, supercharge, unlock, testament, robust, overarching.
2. Banned Transitions: Do NOT use mechanical connectors such as: Furthermore, Moreover, Additionally, In conclusion, Ultimately, Indeed, Thus.
3. Structural Bans: Do NOT summarize the output at the end or provide a concluding wrap-up paragraph. 
4. Punctuation Limits: Avoid semicolons unless absolutely necessary. Use em-dashes for emphasis.`;

export const getToneProfile = (author: string, type: "post" | "author") => {
  let platformDynamics = "";
  let style = "";
  let examples = "";

  if (author === "Lenny Rachitsky") {
    platformDynamics =
      "[Target Platform: Substack/LinkedIn. Guideline: Focus on high-value, actionable insights. Use clear headings and bullet points. End with a thought-provoking question to encourage subscriber engagement.]";
    if (type === "post") {
      style = `- Tone & Attitude: Insightful, direct, and narrative-driven.
- Sentence Rhythm: Balanced mix of short, punchy statements and longer, explanatory sentences.
- Diction: Professional yet accessible. Uses product management terminology naturally.`;
      examples = `The best product managers don't just manage the product—they manage the narrative. If you can't tell a compelling story about where you're going, no one will follow you. Strategy is storytelling.`;
    } else {
      style = `- Tone & Attitude: Highly analytical, structured, and authoritative but humble.
- Sentence Rhythm: Methodical and logical flow. Uses lists and clear frameworks.
- Diction: Clear, concise, and devoid of fluff. Focuses on actionable insights.`;
      examples = `To build a great product, you need to understand the problem better than anyone else. It's not about the solution; it's about the customer's pain.

Growth is a system, not a hack. You can't trick people into using your product long-term. You have to deliver real value.`;
    }
  } else if (author === "Elon Musk") {
    platformDynamics =
      "[Target Platform: X (Twitter). Guideline: Maximize impact with minimal words. Use irony, memes, or direct statements. No hashtags unless ironic.]";
    if (type === "post") {
      style = `- Tone & Attitude: First-principles thinking, dismissive of convention, terse.
- Sentence Rhythm: Short, abrupt, and declarative.
- Diction: Simple, direct, and sometimes cryptic.`;
      examples = `First principles thinking is the only way to solve complex problems. Everything else is just analogy.`;
    } else {
      style = `- Tone & Attitude: Visionary, urgent, and sometimes provocative.
- Sentence Rhythm: Rapid-fire, often fragmented.
- Diction: Technical mixed with meme culture. High conviction.`;
      examples = `Mars is the only option. We must become multi-planetary.

Production is hard. Prototypes are easy.`;
    }
  } else if (author === "Sahil Bloom") {
    platformDynamics =
      "[Target Platform: LinkedIn/Twitter Threads. Guideline: Use the 'hook-body-payoff' structure. Start with a counter-intuitive truth. Use visual formatting (line breaks) to control pacing.]";
    if (type === "post") {
      style = `- Tone & Attitude: Philosophical, motivational, and disciplined.
- Sentence Rhythm: Rhythmic and repetitive for effect.
- Diction: Uses metaphors (Razor's Edge) and contrasts.`;
      examples = `The Razor's Edge: When given two choices, choose the one that is more difficult in the short term. In the long run, the hard path becomes the easy path.`;
    } else {
      style = `- Tone & Attitude: Educational, framework-oriented, and encouraging.
- Sentence Rhythm: Structured with clear takeaways.
- Diction: Focuses on growth, habits, and paradoxes.`;
      examples = `The Paradox of Effort: The more you try to impress people, the less impressed they are.`;
    }
  } else if (author === "Packy McCormick") {
    platformDynamics =
      "[Target Platform: Substack. Guideline: Blend business strategy with pop culture. Optimistic and energetic tone. Use analogies that bridge tech and mainstream concepts.]";
    if (type === "post") {
      style = `- Tone & Attitude: Optimistic, techno-progressive, and enthusiastic.
- Sentence Rhythm: Flowing and energetic.
- Diction: Uses business strategy terms mixed with pop culture references.`;
      examples = `Optimism is a self-fulfilling prophecy. If you believe the future will be better, you're more likely to work to make it so.`;
    } else {
      style = `- Tone & Attitude: Deeply analytical but fun and accessible. "Not Boring."
- Sentence Rhythm: Conversational and engaging, like a smart friend explaining a complex topic.
- Diction: Vivid imagery and analogies.`;
      examples = `Web3 isn't just about tokens; it's about ownership. It's the next evolution of the internet.`;
    }
  } else if (author === "Justin Welsh") {
    platformDynamics =
      "[Target Platform: LinkedIn. Guideline: Solopreneur focus. Short, punchy sentences. High whitespace. Action-oriented advice that stops the scroll.]";
    if (type === "post") {
      style = `- Tone & Attitude: No-nonsense, practical, and solopreneur-focused.
- Sentence Rhythm: Short, punchy, and directive.
- Diction: Focuses on systems, automation, and freedom.`;
      examples = `Solopreneurship isn't about doing everything yourself. It's about building systems that do the work for you.`;
    } else {
      style = `- Tone & Attitude: Instructional, transparent, and empowering.
- Sentence Rhythm: Step-by-step logic.
- Diction: Clear, simple, and action-oriented.`;
      examples = `Build once, sell twice. That's the secret to leverage.`;
    }
  } else if (author === "Naval") {
    platformDynamics =
      "[Target Platform: Twitter. Guideline: Timeless wisdom. Aphoristic style. Dense with meaning, stripping away all fluff. Aim for retrievability.]";
    if (type === "post") {
      style = `- Tone & Attitude: Aphoristic, profound, and timeless.
- Sentence Rhythm: Short, standalone truths.
- Diction: High-concept, philosophical, and wealth-oriented.`;
      examples = `Play long-term games with long-term people. All returns in life come from compound interest.`;
    } else {
      style = `- Tone & Attitude: Zen-like, rational, and detached.
- Sentence Rhythm: Slow, deliberate, and dense with meaning.
- Diction: Precise and intellectual.`;
      examples = `Happiness is a choice you make, not a result you get.`;
    }
  } else {
    // Default fallback
    platformDynamics =
      "[Target Platform: General. Guideline: Clear, professional, and engaging. Focus on readability and clarity.]";
    style = `- Tone & Attitude: Professional and clear.
- Sentence Rhythm: Moderate.
- Diction: Standard business English.`;
    examples = `Consistency is key to success.`;
  }

  return MASTER_PROMPT_TEMPLATE(
    platformDynamics,
    style,
    COMMON_CONSTRAINTS,
    examples,
  );
};
