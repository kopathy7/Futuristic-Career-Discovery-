import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { Upload, CheckCircle2, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { getDomain } from "../data";
import { parseResume } from "../engine/resumeParser";

export function ProfileBuilderPage() {
  const navigate = useNavigate();
  const selectedDomainId = localStorage.getItem("selectedDomain") || "technology";
  const domainConfig = getDomain(selectedDomainId);

  const [step, setStep] = useState(1);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [experience, setExperience] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseMessage, setParseMessage] = useState("");

  const skills = domainConfig ? domainConfig.skills : [];
  const questions = domainConfig ? domainConfig.questions : [];
  const totalSteps = 3;

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setIsParsing(true);
      setParseMessage("Extracting text from resume...");

      try {
        const result = await parseResume(file);
        setParseMessage(`Found ${result.skills.length} skills in your resume!`);

        if (result.skills.length > 0) {
          // Auto-select skills that match this domain
          const domainSkillsLower = skills.map((s) => s.toLowerCase());
          const matchingSkills = result.skills.filter((s) =>
            domainSkillsLower.includes(s.toLowerCase())
          );
          if (matchingSkills.length > 0) {
            setSelectedSkills((prev) => [...new Set([...prev, ...matchingSkills])]);
          }
        }

        if (result.experience) {
          setExperience(result.experience);
        }
      } catch {
        setParseMessage("Could not parse resume. Please select skills manually.");
      } finally {
        setIsParsing(false);
      }
    }
  };

  const handleContinue = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      localStorage.setItem("profileData", JSON.stringify({
        skills: selectedSkills,
        answers,
        experience,
        domain: selectedDomainId,
      }));
      navigate("/analysis");
    }
  };

  const canContinue = () => {
    if (step === 1) return selectedSkills.length > 0;
    if (step === 2) return Object.keys(answers).length === questions.length;
    if (step === 3) return experience !== "";
    return false;
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0a0a0f] via-[#1a0f2e] to-[#0a0a0f]">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-2 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent"
            style={{ top: `${i * 20}%` }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen p-8 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {/* Resume Upload */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white mb-1">Quick Start</h3>
                  <p className="text-sm text-white/60">Upload your resume to auto-detect skills</p>
                </div>
                <label className="cursor-pointer">
                  <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFileUpload} className="hidden" />
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-medium flex items-center gap-2"
                  >
                    <Upload className="w-5 h-5" />
                    Upload Resume
                  </motion.div>
                </label>
              </div>
              {isParsing && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center gap-3">
                  <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                  <span className="text-blue-400">{parseMessage}</span>
                </motion.div>
              )}
              {uploadedFile && !isParsing && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-green-400">{parseMessage || `${uploadedFile.name} uploaded!`}</span>
                </motion.div>
              )}
            </GlassCard>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex justify-center"
          >
            <div className="w-full max-w-4xl">

              <div className="flex items-center justify-center gap-12 mb-2">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${step >= s
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-white/10 text-white/40"
                        }`}
                    >
                      {s}
                    </div>

                    {s < 3 && (
                      <div className="w-24 h-1 mx-4 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                          initial={{ width: "0%" }}
                          animate={{ width: step > s ? "100%" : "0%" }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-20 text-center">
                <span className="w-24">Skills</span>
                <span className="w-24">Interests</span>
                <span className="w-24">Experience</span>
              </div>

            </div>
          </motion.div>

          {/* Step Content */}
          <GlassCard className="p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-white mb-2">Select Your Skills</h2>
                  <p className="text-white/50 text-sm mb-6">Domain: {domainConfig?.title || selectedDomainId}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[400px] overflow-y-auto pr-2">
                    {skills.map((skill) => {
                      const isSelected = selectedSkills.includes(skill);
                      return (
                        <motion.button key={skill} onClick={() => toggleSkill(skill)}
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          className={`p-3 rounded-xl border transition-all text-sm ${isSelected
                              ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500 text-white"
                              : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                            }`}>{skill}</motion.button>
                      );
                    })}
                  </div>
                  {selectedSkills.length > 0 && (
                    <p className="text-purple-400 text-sm mt-4">{selectedSkills.length} skills selected</p>
                  )}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-white mb-6">Tell us about your preferences</h2>
                  <div className="space-y-6">
                    {questions.map((q, qIndex) => (
                      <div key={qIndex}>
                        <p className="text-white/80 mb-3">{q.question}</p>
                        <div className="grid grid-cols-2 gap-3">
                          {q.options.map((option: string) => (
                            <motion.button key={option}
                              onClick={() => setAnswers({ ...answers, [qIndex]: option })}
                              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                              className={`p-3 rounded-xl border transition-all text-sm ${answers[qIndex] === option
                                  ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500 text-white"
                                  : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                                }`}>{option}</motion.button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-white mb-6">Experience Level</h2>
                  <div className="space-y-4">
                    {["beginner", "intermediate", "advanced", "expert"].map((level) => (
                      <motion.button key={level} onClick={() => setExperience(level)}
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        className={`w-full p-4 rounded-xl border transition-all ${experience === level
                            ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500 text-white"
                            : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                          }`}>
                        <div className="flex items-center justify-between">
                          <span className="capitalize">{level}</span>
                          {experience === level && <CheckCircle2 className="w-5 h-5 text-purple-400" />}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <motion.button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
              whileHover={step > 1 ? { scale: 1.05 } : {}} whileTap={step > 1 ? { scale: 0.95 } : {}}
              className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${step > 1 ? "bg-white/10 text-white hover:bg-white/20" : "bg-white/5 text-white/30 cursor-not-allowed"
                }`}>
              <ArrowLeft className="w-5 h-5" /> Back
            </motion.button>
            <motion.button onClick={handleContinue} disabled={!canContinue()}
              whileHover={canContinue() ? { scale: 1.05 } : {}} whileTap={canContinue() ? { scale: 0.95 } : {}}
              className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all ${canContinue()
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50"
                  : "bg-white/5 text-white/30 cursor-not-allowed"
                }`}>
              {step === totalSteps ? "Generate Career Path" : "Continue"}
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
