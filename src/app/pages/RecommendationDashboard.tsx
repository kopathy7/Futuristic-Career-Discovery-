import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { TrendingUp, Target, Award, MessageSquare, ArrowRight, User, Home, RefreshCw } from "lucide-react";
import { RecommendationResult } from "../data/types";

export function RecommendationDashboard() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";
  const [recommendations, setRecommendations] = useState<RecommendationResult[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("recommendations");
    if (stored) {
      try {
        setRecommendations(JSON.parse(stored));
      } catch { /* empty */ }
    }
  }, []);

  const topMatch = recommendations.length > 0 ? recommendations[0] : null;
  const avgDemand = recommendations.length > 0
    ? (recommendations.filter(r => r.career.demandLevel === "Very High" || r.career.demandLevel === "High").length > recommendations.length / 2 ? "High" : "Medium")
    : "N/A";

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#0f1a2e] to-[#0a0a0f]">
      {/* Star field */}
      <div className="absolute inset-0">
        {[...Array(80)].map((_, i) => (
          <motion.div key={i} className="absolute w-1 h-1 bg-white rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }} />
        ))}
        {[...Array(3)].map((_, i) => (
          <motion.div key={`star-${i}`}
            className="absolute h-0.5 w-20 bg-gradient-to-r from-transparent via-white to-transparent"
            style={{ top: `${Math.random() * 100}%` }}
            initial={{ left: "-100px", opacity: 0 }}
            animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
            transition={{ duration: 2, delay: i * 3, repeat: Infinity, repeatDelay: 5 }} />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          {/* Navigation */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="fixed top-8 right-8 z-50 flex gap-3">
            <motion.button onClick={() => navigate("/profile")} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg"
              title="View Profile"><User className="w-5 h-5" /></motion.button>
            <motion.button onClick={() => navigate("/domain-selection")} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg"
              title="Change Domain"><Home className="w-5 h-5" /></motion.button>
            <motion.button onClick={() => { if (confirm("Reset your profile and start over?")) { localStorage.clear(); navigate("/"); } }}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all shadow-lg"
              title="Reset"><RefreshCw className="w-5 h-5" /></motion.button>
          </motion.div>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} className="mb-12 pt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Your Career Matches, {userName}
                </h1>
                <p className="text-white/70">Personalized recommendations based on your profile</p>
              </div>
              <motion.button onClick={() => navigate("/mentor-chat")} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-medium flex items-center gap-2 shadow-lg shadow-cyan-500/50">
                <MessageSquare className="w-5 h-5" /> Chat with AI Mentor
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { label: "Careers Found", value: recommendations.length, icon: Target, color: "purple" },
                { label: "Best Match", value: topMatch ? `${topMatch.matchScore}%` : "N/A", icon: Award, color: "pink" },
                { label: "Avg Market Demand", value: avgDemand, icon: TrendingUp, color: "cyan" },
              ].map((stat, index) => (
                <GlassCard key={index} delay={index * 0.1} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-sm text-white/60">{stat.label}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Career Cards */}
          {recommendations.length === 0 ? (
            <GlassCard className="p-8 text-center">
              <p className="text-white/70 text-lg">No recommendations found. Please complete your profile first.</p>
              <motion.button onClick={() => navigate("/domain-selection")} whileHover={{ scale: 1.05 }}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white">
                Start Profile Builder
              </motion.button>
            </GlassCard>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendations.map((rec, index) => (
                <motion.div key={rec.career.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }} whileHover={{ y: -5 }}>
                  <GlassCard className="p-6 cursor-pointer" hover>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="text-5xl">{rec.career.icon}</div>
                        <div>
                          <h3 className="text-white mb-1">{rec.career.title}</h3>
                          <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded-full text-xs ${rec.career.demandLevel === "Very High" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                              }`}>{rec.career.demandLevel} Demand</span>
                            <span className="text-white/60 text-sm">{rec.career.salaryRange}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Match Score */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-white/70">Match Score</span>
                        <span className="text-sm font-medium text-white">{rec.matchScore}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div className={`h-full bg-gradient-to-r ${rec.matchScore >= 70 ? "from-green-500 to-emerald-500"
                            : rec.matchScore >= 40 ? "from-blue-500 to-cyan-500"
                              : "from-purple-500 to-pink-500"
                          }`} initial={{ width: 0 }} animate={{ width: `${rec.matchScore}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.5 }} />
                      </div>
                    </div>

                    {/* Skill Gaps */}
                    {rec.skillGaps.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm text-white/70 mb-2">Skills to Learn:</p>
                        <div className="flex flex-wrap gap-2">
                          {rec.skillGaps.slice(0, 4).map((skill: string) => (
                            <span key={skill} className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-lg text-xs">{skill}</span>
                          ))}
                          {rec.skillGaps.length > 4 && (
                            <span className="px-3 py-1 bg-white/10 text-white/50 rounded-lg text-xs">+{rec.skillGaps.length - 4} more</span>
                          )}
                        </div>
                      </div>
                    )}

                    <motion.button onClick={() => navigate(`/career/${rec.career.id}`)}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white font-medium flex items-center justify-center gap-2">
                      View Learning Roadmap <ArrowRight className="w-5 h-5" />
                    </motion.button>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}