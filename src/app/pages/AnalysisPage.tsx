import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Brain, Sparkles, Zap } from "lucide-react";
import { getDomain } from "../data";
import { getRecommendations } from "../engine/recommendationEngine";

const messages = [
  "Analyzing your skills...",
  "Matching with career database...",
  "Computing skill overlap scores...",
  "Evaluating preference alignment...",
  "Calculating experience fit...",
  "Ranking career matches...",
  "Generating personalized recommendations...",
];

export function AnalysisPage() {
  const navigate = useNavigate();
  const [currentMessage, setCurrentMessage] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Run the actual recommendation engine
    const profileData = JSON.parse(localStorage.getItem("profileData") || "{}");
    const domainId = profileData.domain || localStorage.getItem("selectedDomain") || "technology";
    const domain = getDomain(domainId);

    if (domain) {
      const results = getRecommendations(
        domain,
        profileData.skills || [],
        profileData.answers || {},
        profileData.experience || "beginner"
      );
      // Store the results
      localStorage.setItem("recommendations", JSON.stringify(results));
    }

    // Animate the progress
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 800);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(messageInterval);
          setTimeout(() => navigate("/recommendations"), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 40);

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
  }, [navigate]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
      {/* Neural Network Background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div key={i} className="absolute w-2 h-2 bg-purple-400 rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }} />
        ))}
        <svg className="absolute inset-0 w-full h-full">
          {[...Array(15)].map((_, i) => (
            <motion.line key={i}
              x1={`${Math.random() * 100}%`} y1={`${Math.random() * 100}%`}
              x2={`${Math.random() * 100}%`} y2={`${Math.random() * 100}%`}
              stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }} />
          ))}
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {[...Array(4)].map((_, i) => (
            <motion.div key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-purple-500/30"
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{ width: [0, 400, 800], height: [0, 400, 800], opacity: [1, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.75, ease: "easeOut" }} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-8">
        <div className="max-w-2xl w-full text-center">
          <motion.div
            className="inline-flex items-center justify-center w-32 h-32 mb-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 relative"
            animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
            transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}>
            <motion.div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 blur-2xl opacity-50"
              animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 2, repeat: Infinity }} />
            <Brain className="w-16 h-16 text-white relative z-10" />
            {[Sparkles, Zap].map((Icon, i) => (
              <motion.div key={i} className="absolute w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center"
                style={{ top: "50%", left: "50%" }}
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 1.5 }}>
                <motion.div style={{ x: 60 }} animate={{ rotate: [0, -360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                  <Icon className="w-4 h-4 text-white" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <motion.h1 className="mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
            animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }}>
            AI Analysis in Progress
          </motion.h1>

          <div className="h-8 mb-8">
            <motion.p key={currentMessage} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }} className="text-xl text-white/80">
              {messages[currentMessage]}
            </motion.p>
          </div>

          <div className="w-full max-w-md mx-auto mb-4">
            <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500"
                initial={{ width: "0%" }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
            </div>
            <motion.p className="text-white/60 mt-2" animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}>
              {progress}% Complete
            </motion.p>
          </div>

          <div className="flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <motion.div key={i} className="w-3 h-3 bg-purple-500 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
