import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, Send, Sparkles, User, Bot } from "lucide-react";
import { RecommendationResult } from "../data/types";

/* ============================
   TYPES
============================ */

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface AIContext {
  domain: string;
  skills: string[];
  topCareer: string | null;
  missingSkills: string[];
}

interface AIMemory {
  discussedSkills: boolean;
  discussedSalary: boolean;
  discussedRoadmap: boolean;
  discussedInterview: boolean;
}

/* ============================
   SMART LOCAL AI ENGINE
============================ */

function classifyIntent(message: string): string {
  const msg = message.toLowerCase();

  if (/(skill|improve|learn|priority)/.test(msg)) return "skills";
  if (/(salary|earn|pay|money|income)/.test(msg)) return "salary";
  if (/(roadmap|plan|steps|path)/.test(msg)) return "roadmap";
  if (/(time|how long|job-ready|ready)/.test(msg)) return "timeline";
  if (/(certif)/.test(msg)) return "certification";
  if (/(interview|prepare)/.test(msg)) return "interview";
  if (/(switch|change|transition)/.test(msg)) return "switch";

  return "general";
}

function generateAIResponse(
  userMessage: string,
  context: AIContext,
  memory: AIMemory
): { reply: string; updatedMemory: AIMemory } {

  const intent = classifyIntent(userMessage);
  const { domain, skills, topCareer, missingSkills } = context;

  const readiness = Math.max(45, 100 - missingSkills.length * 10);

  const random = (arr: string[]) =>
    arr[Math.floor(Math.random() * arr.length)];

  let reply = "";

  switch (intent) {

    case "skills":
      memory.discussedSkills = true;
      reply = `
To become a strong ${topCareer || domain + " professional"}, focus on:

${missingSkills.slice(0, 3).map(s => `• ${s}`).join("\n") || "• Advanced mastery in your stack"}

You already have strength in ${skills.slice(0, 2).join(", ") || "core foundations"}.

Closing these gaps can boost your readiness from ${readiness}% to 85%+.
`;
      break;

    case "salary":
      memory.discussedSalary = true;
      reply = `
In ${domain}, ${topCareer || "top roles"} typically grow like this:

Entry → Learning phase  
Mid → Strong salary growth  
Senior → High compensation  

Your income depends directly on skill depth + project quality.
`;
      break;

    case "roadmap":
      memory.discussedRoadmap = true;
      reply = `
Here’s your strategic roadmap for ${topCareer || domain}:

Phase 1 → Strengthen fundamentals  
Phase 2 → Master ${missingSkills[0] || "advanced concepts"}  
Phase 3 → Build 2 real-world projects  
Phase 4 → Mock interviews  
Phase 5 → Apply strategically  

Consistency > Intensity.
`;
      break;

    case "timeline":
      reply =
        missingSkills.length > 3
          ? `With consistent effort (2–3 hrs daily), you can be job-ready in 8–12 months.`
          : `You're close. With focused learning, you can reach industry level in 4–6 months 🚀`;
      break;

    case "certification":
      reply = `
Certifications help, but projects matter more.

Choose certifications aligned with ${topCareer || domain}.  
Always prioritize practical implementation over theory.
`;
      break;

    case "interview":
      memory.discussedInterview = true;
      reply = `
Interview strategy for ${topCareer || domain}:

1. Master your top 3 skills deeply  
2. Be ready to explain projects clearly  
3. Practice problem-solving live  
4. Prepare behavioral answers  

Clarity + confidence = selection.
`;
      break;

    case "switch":
      reply = `
Career transitions are achievable.

Your transferable skills like ${skills.slice(0, 2).join(", ") || "current abilities"} can help you move toward ${topCareer || "your target role"}.

Bridge domain gaps strategically.
`;
      break;

    default:
      reply = random([
        `You're currently ${readiness}% ready for ${topCareer || domain}. Small improvements can create big leverage.`,
        `Instead of learning randomly, focus on high-impact skills like ${missingSkills[0] || "advanced tools"}.`,
        `You’re closer than you think. What specific area do you want to optimize next?`,
        `Strategic growth beats scattered learning. Let’s build your edge step by step.`
      ]);
  }

  return { reply, updatedMemory: memory };
}

/* ============================
   COMPONENT
============================ */

export function ChatMentorPage() {
  const navigate = useNavigate();

  const profileData = JSON.parse(localStorage.getItem("profileData") || "{}");
  const domain = profileData.domain || localStorage.getItem("selectedDomain") || "technology";
  const skills: string[] = profileData.skills || [];
  const missingSkills: string[] = JSON.parse(localStorage.getItem("skillGaps") || "[]");

  let topCareer: string | null = null;
  try {
    const recs: RecommendationResult[] = JSON.parse(localStorage.getItem("recommendations") || "[]");
    if (recs.length > 0) topCareer = recs[0].career.title;
  } catch {}

  const context: AIContext = { domain, skills, topCareer, missingSkills };

  const [memory, setMemory] = useState<AIMemory>({
    discussedSkills: false,
    discussedSalary: false,
    discussedRoadmap: false,
    discussedInterview: false
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `Hello! Based on your profile, you're about ${Math.max(45, 100 - missingSkills.length * 10)}% ready for ${topCareer || domain}.  

Ask me anything about skills, roadmap, salary, or interview prep 🚀`,
      sender: "ai",
      timestamp: new Date(),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => { scrollToBottom(); }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const { reply, updatedMemory } = generateAIResponse(messageText, context, memory);

      const aiMessage: Message = {
        id: messages.length + 2,
        text: reply,
        sender: "ai",
        timestamp: new Date(),
      };

      setMemory(updatedMemory);
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#0f1a2e] to-[#0a0a0f]">
      <div className="relative z-10 h-screen flex flex-col p-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <button onClick={() => navigate("/recommendations")} className="flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-5 h-5" /> Back to Recommendations
          </button>
          <GlassCard className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-white">AI Career Mentor</h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-white/60">Online • {domain} specialist</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <GlassCard className="flex-1 p-6 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div key={message.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-[80%] px-4 py-3 rounded-2xl bg-white/10 text-white text-sm">
                    {message.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <div className="text-white/50 text-sm">AI is thinking...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything about your career..."
              className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
            />
            <motion.button onClick={() => handleSend()} whileHover={{ scale: 1.05 }}
              className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
              <Send className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}