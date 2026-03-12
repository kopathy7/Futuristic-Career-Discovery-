import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, User, Mail, Briefcase, Target, Award, LogOut, RefreshCw } from "lucide-react";

export function ProfilePage() {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "User";
  const userEmail = localStorage.getItem("userEmail") || "Not set";
  const selectedDomain = localStorage.getItem("selectedDomain") || "Not selected";
  const profileData = JSON.parse(localStorage.getItem("profileData") || "{}");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset your profile and start over?")) {
      localStorage.clear();
      navigate("/");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 pt-8"
          >
            <button
              onClick={() => navigate("/recommendations")}
              className="flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Recommendations
            </button>

            <h1 className="mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Your Profile
            </h1>
            <p className="text-white/70">Manage your career discovery settings</p>
          </motion.div>

          {/* Profile Card */}
          <GlassCard className="p-8 mb-6" delay={0.1}>
            <div className="flex items-center gap-6 mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-white mb-2">{userName}</h2>
                <div className="flex items-center gap-2 text-white/60">
                  <Mail className="w-4 h-4" />
                  <span>{userEmail}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Selected Domain */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Selected Domain</p>
                    <p className="text-white capitalize">{selectedDomain}</p>
                  </div>
                </div>
              </div>

              {/* Experience Level */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Experience Level</p>
                    <p className="text-white capitalize">{profileData.experience || "Not set"}</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Skills */}
          {profileData.skills && profileData.skills.length > 0 && (
            <GlassCard className="p-6 mb-6" delay={0.2}>
              <h3 className="text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-purple-400" />
                Your Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {profileData.skills.map((skill: string) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg text-purple-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          )}

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              onClick={handleReset}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-white/5 border border-white/10 rounded-xl text-white hover:border-orange-500/50 transition-all flex items-center justify-center gap-3"
            >
              <RefreshCw className="w-5 h-5 text-orange-400" />
              <span>Reset & Start Over</span>
            </motion.button>

            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-4 bg-white/5 border border-white/10 rounded-xl text-white hover:border-red-500/50 transition-all flex items-center justify-center gap-3"
            >
              <LogOut className="w-5 h-5 text-red-400" />
              <span>Logout</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
