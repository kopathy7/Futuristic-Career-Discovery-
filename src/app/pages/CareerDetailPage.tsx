import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, CheckCircle2, Circle, Book, Video, FileText, ExternalLink } from "lucide-react";
import { getCareerById } from "../data";
import { RecommendationResult } from "../data/types";

export function CareerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Look up career from dataset
  const career = getCareerById(id || "");

  // Get recommendation result for this career (if available)
  let recResult: RecommendationResult | null = null;
  try {
    const stored = localStorage.getItem("recommendations");
    if (stored) {
      const recs: RecommendationResult[] = JSON.parse(stored);
      recResult = recs.find((r) => r.career.id === id) || null;
    }
  } catch { /* empty */ }

  if (!career) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
        <GlassCard className="p-8 text-center">
          <p className="text-white text-xl mb-4">Career not found</p>
          <motion.button onClick={() => navigate("/recommendations")} whileHover={{ scale: 1.05 }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white">
            Back to Recommendations
          </motion.button>
        </GlassCard>
      </div>
    );
  }

  const userSkills = recResult ? recResult.matchedSkills : [];
  const skillGaps = recResult ? recResult.skillGaps : career.requiredSkills;

  const getIcon = (type: string) => {
    switch (type) {
      case "video": return Video;
      case "book": return Book;
      case "article": return FileText;
      default: return Book;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(2)].map((_, i) => (
          <motion.div key={i} className="absolute left-1/2 top-0 h-full w-1"
            style={{ transform: `translateX(${i === 0 ? "-50px" : "50px"})` }}>
            {[...Array(10)].map((_, j) => (
              <motion.div key={j} className="absolute w-4 h-4 bg-purple-500/30 rounded-full"
                style={{ top: `${j * 10}%` }}
                animate={{ x: i === 0 ? [0, 50, 0] : [0, -50, 0], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: j * 0.3 }} />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen p-8">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 pt-8">
            <button onClick={() => navigate("/recommendations")}
              className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-5 h-5" /> Back to Recommendations
            </button>
            <GlassCard className="p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">{career.icon}</span>
                <div>
                  <h1 className="mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                    {career.title}
                  </h1>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs ${career.demandLevel === "Very High" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"
                      }`}>{career.demandLevel} Demand</span>
                    <span className="text-white/60 text-sm">{career.salaryRange}</span>
                    {recResult && <span className="px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-400">{recResult.matchScore}% Match</span>}
                  </div>
                </div>
              </div>
              <p className="text-white/70 text-lg">{career.overview}</p>
            </GlassCard>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Skills Column */}
            <div className="space-y-6">
              {userSkills.length > 0 && (
                <GlassCard className="p-6" delay={0.1}>
                  <h3 className="text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" /> Your Matching Skills
                  </h3>
                  <div className="space-y-2">
                    {userSkills.map((skill: string) => (
                      <div key={skill} className="px-3 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">{skill}</div>
                    ))}
                  </div>
                </GlassCard>
              )}
              <GlassCard className="p-6" delay={0.2}>
                <h3 className="text-white mb-4 flex items-center gap-2">
                  <Circle className="w-5 h-5 text-orange-400" /> Skills to Learn
                </h3>
                <div className="space-y-2">
                  {skillGaps.map((skill: string) => (
                    <div key={skill} className="px-3 py-2 bg-orange-500/10 border border-orange-500/30 rounded-lg text-orange-400 text-sm">{skill}</div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Roadmap + Resources */}
            <div className="lg:col-span-2">
              <GlassCard className="p-6" delay={0.3}>
                <h2 className="text-white mb-6">Learning Roadmap</h2>
                <div className="space-y-6">
                  {career.roadmap.map((phase, index) => (
                    <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }} className="relative">
                      {index < career.roadmap.length - 1 && <div className="absolute left-6 top-12 w-0.5 h-full bg-white/10" />}
                      <div className="flex gap-4">
                        <div className="relative">
                          <motion.div className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500"
                            whileHover={{ scale: 1.1 }}>
                            <span className="text-white font-bold">{index + 1}</span>
                          </motion.div>
                        </div>
                        <div className="flex-1 pb-8">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-white">{phase.phase}</h3>
                            <span className="text-sm text-white/60">{phase.duration}</span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {phase.skills.map((skill: string) => (
                              <span key={skill} className="px-3 py-1 rounded-lg text-xs bg-purple-500/20 text-purple-400">{skill}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard className="p-6 mt-6" delay={0.5}>
                <h2 className="text-white mb-4">Learning Resources</h2>
                <div className="space-y-3">
                  {career.resources.map((resource, index) => {
                    const Icon = getIcon(resource.type);
                    return (
                      <motion.div key={index} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }} whileHover={{ x: 5 }}
                        className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/50 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white text-sm">{resource.title}</h4>
                            <p className="text-white/60 text-xs">{resource.platform}</p>
                          </div>
                          <ExternalLink className="w-4 h-4 text-white/40" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}