import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, FileText, Send, Zap, ShieldCheck, CheckCircle2, MessageSquareCode } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [terminalWarning, setTerminalWarning] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (terminalWarning) setTerminalWarning(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setTerminalWarning('WARNING: ALL FIELD VALUES MUST BE COMPLIANT');
      return;
    }

    setIsSubmitting(true);
    // Simulate high-security serverless transaction processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1800);
  };

  return (
    <section
      id="contact-convergence"
      className="min-h-screen w-full flex flex-col justify-center py-24 px-6 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16 z-10">
        
        {/* Header Block Section */}
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.2em] block">
            // SECTION_09: CONVERGENCE COMMAND CENTRAL
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Initiate Connection
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Let's forge resilient system automations, optimize server structures, or scale developer tools together. 
            Initialize a message below via secure shell request.
          </p>
        </div>

        {/* Dynamic Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Social Gateways and Command Links */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-sans font-semibold text-lg md:text-xl text-white tracking-tight">
                Global Network Integrations
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed select-text">
                Access my active professional channels directly to audit code repositories, read background documentations, or setup consultation sessions.
              </p>

              {/* Grid block of social triggers */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* LinkedIn Anchor */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col p-4 bg-black/80 border border-blue-500/15 rounded-xl hover:border-cyan-400/50 transition-all select-none group space-y-3"
                >
                  <div className="p-2 border border-blue-500/20 rounded-lg bg-blue-500/5 text-blue-400 w-max group-hover:bg-blue-500/15 group-hover:text-blue-300 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">LinkedIn</h4>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tight mt-0.5 block">LINK_SECURE::EST</span>
                  </div>
                </a>

                {/* GitHub Anchor */}
                <a
                  href="https://github.com/sevenproductions85"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col p-4 bg-black/80 border border-blue-500/15 rounded-xl hover:border-cyan-400/50 transition-all select-none group space-y-3"
                >
                  <div className="p-2 border border-blue-500/20 rounded-lg bg-blue-500/5 text-blue-400 w-max group-hover:bg-blue-500/15 group-hover:text-blue-300 transition-colors">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">GitHub</h4>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tight mt-0.5 block">CODE_REPOS_ROOT</span>
                  </div>
                </a>

                {/* Email Anchor */}
                <a
                  href="mailto:sevenproductions85@gmail.com"
                  className="flex flex-col p-4 bg-black/80 border border-blue-500/15 rounded-xl hover:border-cyan-400/50 transition-all select-none group space-y-3"
                >
                  <div className="p-2 border border-blue-500/20 rounded-lg bg-blue-500/5 text-blue-400 w-max group-hover:bg-blue-500/15 group-hover:text-blue-300 transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">Email</h4>
                    <span className="text-[10px] text-gray-500 font-mono tracking-tight mt-0.5 block">sevenproductions85@...</span>
                  </div>
                </a>

                {/* CV Download Anchor */}
                <a
                  href="#download-cv"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('DOWNLOADING COMPLIANT CV PACKET: ANDREI_COSCIUC_ENGINEERING_RESUME.pdf');
                  }}
                  className="flex flex-col p-4 bg-black/80 border border-blue-500/15 rounded-xl hover:border-cyan-400/50 transition-all select-none group space-y-3 animate-pulse"
                >
                  <div className="p-2 border border-blue-500/20 rounded-lg bg-blue-500/5 text-blue-400 w-max group-hover:bg-blue-500/15 group-hover:text-blue-300 transition-colors">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-white uppercase tracking-wider">Resume PDF</h4>
                    <span className="text-[10px] text-cyan-400 font-mono tracking-tight mt-0.5 block font-bold">DOWN_SYSTEM_MIME</span>
                  </div>
                </a>

              </div>
            </div>

            {/* Shield compliance badge footer */}
            <div className="bg-cyan-950/15 border border-cyan-500/10 p-4 rounded-xl flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-cyan-400 animate-bounce shrink-0" />
              <div className="space-y-0.5">
                <span className="font-mono text-[9px] text-cyan-400 block tracking-widest uppercase">// SEC_LINK_REDUNDANT_SECURED</span>
                <p className="text-[11px] text-gray-400 leading-normal">API gateway triggers are heavily-sandboxed and safe against script executions.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Secure Message Shell Terminal */}
          <div className="lg:col-span-7 bg-black/85 border border-cyan-500/25 rounded-2xl p-6 flex flex-col justify-between shadow-[0_4px_45px_rgba(0,0,0,0.8)] relative">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-cyan-400/20 animate-pulse pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-cyan-500/10 pb-3 mb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                  <MessageSquareCode className="h-4.5 w-4.5" />
                  <span>TRANSACTIONAL_MESSAGE_PORTAL.dll</span>
                </div>
                <span className="font-mono text-[9px] text-gray-500 uppercase select-none">RSA 4096 COMPRESSED</span>
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4 text-xs font-mono"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-gray-400 text-[10px] uppercase">COMMUNICATOR_NAME:</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full bg-[#03060f] border border-blue-500/15 focus:border-cyan-400/60 rounded-lg p-3 text-white placeholder-gray-600 outline-none transition-all font-mono text-xs"
                          placeholder="ENTER SIGNATURE"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5 text-left">
                        <label className="text-gray-400 text-[10px] uppercase">RETURN_EMAIL_GATEWAY:</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full bg-[#03060f] border border-blue-500/15 focus:border-cyan-400/60 rounded-lg p-3 text-white placeholder-gray-600 outline-none transition-all font-mono text-xs"
                          placeholder="ENTER GATEWAY"
                        />
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-gray-400 text-[10px] uppercase font-mono">MESSAGE_BODY_PAYLOAD:</label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full bg-[#03060f] border border-blue-500/15 focus:border-cyan-400/60 rounded-lg p-3 text-white placeholder-gray-600 outline-none transition-all font-mono text-xs resize-none"
                        placeholder="FORMAT WORKFLOW SPECIFICATION OR PROPOSAL HERE..."
                      />
                    </div>

                    {/* Form validations error line */}
                    {terminalWarning && (
                      <div className="text-center font-bold text-red-400 text-[10px] border border-red-500/20 bg-red-950/20 p-2 rounded-md animate-bounce select-none">
                        {terminalWarning}
                      </div>
                    )}

                    {/* Submit action */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-800 text-black font-semibold uppercase tracking-widest text-xs py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin h-4 w-4 border-2 border-black border-t-transparent rounded-full" />
                            <span>EXECUTING SERVER TRANSACT...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            <span>DISPATCH PROTOCOL</span>
                          </>
                        )}
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>

                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="font-mono text-sm font-bold text-white uppercase tracking-wider">PAYLOAD TRANSMITTED</h4>
                      <p className="text-xs text-blue-300 font-mono">
                        // SECURE_GATEWAY_SUCCESS [TRANSACT_CODE: 202_ACCEPTED]
                      </p>
                      <p className="text-xs text-gray-400 leading-relaxed font-sans mt-2 select-text">
                        Thank you. Your proposal has bypassed the firewall and logged safely. Andrei Cosciuc will review this and respond shortly.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 px-4 py-1.5 bg-gray-950 border border-gray-800 hover:border-cyan-400 text-cyan-400 rounded-md font-mono text-[10px] uppercase cursor-pointer"
                    >
                      &gt; Open Terminal Again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Final Outward Zoom Bento signature panel display */}
        <div className="pt-8 border-t border-cyan-500/10 text-center space-y-4">
          <div className="relative inline-block px-12 py-10 rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-cyan-950/20 to-transparent max-w-2xl mx-auto overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.03)] select-text">
            {/* Corner Bracket Accents representing custom sci-fi hardware boundaries */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-400" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-400" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-400" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-400" />

            {/* Glowing solar laser halo */}
            <span className="absolute -inset-10 bg-cyan-400/5 blur-3xl pointer-events-none" />

            <h4 className="font-mono text-xs text-gray-400 uppercase tracking-[0.3em] font-medium leading-normal block select-none">
              INTERCONNECTED ECOSYSTEM PROTOCOL achieved
            </h4>

            <p className="text-lg md:text-2xl font-bold text-white tracking-tight leading-relaxed max-w-lg mx-auto pt-3">
              "Building the future through Automation, Cloud and AI."
            </p>
          </div>

          <div className="text-gray-600 font-mono text-[9px] select-none uppercase">
            Designed for Andrei Cosciuc. Powered by custom HTML5 engine. ALL RIGHTS VALIDATED © 2026.
          </div>
        </div>

      </div>
    </section>
  );
};
