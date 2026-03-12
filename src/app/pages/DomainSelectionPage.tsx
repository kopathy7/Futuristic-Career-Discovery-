import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { Code, Briefcase, Palette, TrendingUp, Heart, ArrowRight } from "lucide-react";

const domains = [
  {
    id: "technology",
    title: "Technology",
    icon: Code,
    description: "Software, AI, Data Science",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "business",
    title: "Business",
    icon: Briefcase,
    description: "Management, Marketing, Finance",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "creative",
    title: "Creative",
    icon: Palette,
    description: "Design, Art, Content Creation",
    gradient: "from-pink-500 to-orange-500",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    icon: Heart,
    description: "Medical, Wellness, Research",
    gradient: "from-red-500 to-pink-500",
  },
];

export function DomainSelectionPage() {
  const navigate = useNavigate();
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const userName = localStorage.getItem("userName") || "User";

  const handleContinue = () => {
    if (selectedDomain) {
      localStorage.setItem("selectedDomain", selectedDomain);
      navigate("/profile-builder");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#0f0a1e] to-[#0a0a0f]">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Rotating gradient meshes */}
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: "radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)",
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-0 right-0 w-full h-full"
          style={{
            background: "radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)",
          }}
          animate={{
            rotate: [360, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 border border-white/5 rounded-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 pt-8"
          >
            <motion.h1
              className="mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
            >
              Welcome, {userName}!
            </motion.h1>
            <p className="text-xl text-white/70">Choose your domain of interest</p>
          </motion.div>

          {/* Domain Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
            {domains.map((domain, index) => {
              const Icon = domain.icon;
              const isSelected = selectedDomain === domain.id;

              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedDomain(domain.id)}
                  className="cursor-pointer"
                >
                  <GlassCard
                    className={`p-6 transition-all duration-300 ${isSelected
                      ? "ring-2 ring-purple-500 shadow-2xl shadow-purple-500/50"
                      : "hover:shadow-xl"
                      }`}
                  >
                    <div className="relative">
                      {isSelected && (
                        <motion.div
                          className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-30"
                          layoutId="selectedDomain"
                        />
                      )}
                      <div className="relative">
                        <div className={`inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br ${domain.gradient}`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="mb-2 text-white">{domain.title}</h3>
                        <p className="text-sm text-white/60">{domain.description}</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>

          {/* Continue Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center"
          >
            <motion.button
              onClick={handleContinue}
              disabled={!selectedDomain}
              whileHover={selectedDomain ? { scale: 1.05 } : {}}
              whileTap={selectedDomain ? { scale: 0.95 } : {}}
              className={`
                px-8 py-4 rounded-2xl font-medium flex items-center gap-3 transition-all
                ${selectedDomain
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70"
                  : "bg-white/5 text-white/30 cursor-not-allowed"
                }
              `}
            >
              Continue to Profile Builder
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
