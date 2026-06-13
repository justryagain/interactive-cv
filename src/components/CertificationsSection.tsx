import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data';
import { Award, ShieldAlert, FileCheck, Layers, ExternalLink, ShieldCheck, HelpCircle } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Map certification specific icon keys
  const renderCertIcon = (iconName: string, color: string) => {
    const style = "h-8 w-8 text-cyan-400";
    switch (iconName) {
      case 'FileCheck': return <FileCheck className={style} style={{ color }} />;
      case 'ShieldAlert': return <ShieldAlert className={style} style={{ color }} />;
      case 'Award': return <Award className={style} style={{ color }} />;
      case 'Layers': return <Layers className={style} style={{ color }} />;
      default: return <Award className={style} />;
    }
  };

  return (
    <section
      id="certifications"
      className="min-h-screen w-full flex flex-col justify-center py-20 px-6 md:px-12 relative overflow-hidden bg-black/60"
    >
      {/* Background Hologram Vault Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-blue-500/5 animate-[spin_100s_linear_infinite] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border-t border-b border-cyan-500/10 animate-[spin_40s_linear_infinite_reverse] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full space-y-10 z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <span className="font-mono text-xs text-cyan-400 uppercase tracking-[0.2em] block">
            // SECTION_06: SYSTEM SECURITY & COMPLIANCE VAULT
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Verified Credentials
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            Industry accredited validations certifying depth in cloud systems administration, 
            CI/CD release tooling, and Kubernetes operations compliance.
          </p>
        </div>

        {/* Diagonal Floating Grid Deck of Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
          {CERTIFICATIONS.map((cert, index) => {
            const isHovered = cert.id === hoveredId;

            return (
              <motion.div
                key={cert.id}
                onMouseEnter={() => setHoveredId(cert.id)}
                onMouseLeave={() => setHoveredId(null)}
                
                // Continuous slow floating motion to simulate floating in vault space
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.4,
                }}
                className="relative bg-black/85 border border-blue-500/20 rounded-2xl p-6 flex flex-col justify-between h-[250px] shadow-[0_4px_30px_rgba(0,0,0,0.6)] backdrop-blur-md cursor-pointer group hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.05)] transition-all duration-300"
              >
                {/* Embedded Energy Light Beam flowing around the card */}
                {isHovered && (
                  <span className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent animate-pulse pointer-events-none" />
                )}

                {/* Card Top */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest block pt-1">
                      {cert.issuer}
                    </span>
                    <ShieldCheck className="h-4.5 w-4.5 text-cyan-400/60" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-gray-200 group-hover:text-white leading-tight min-h-[46px] select-text">
                      {cert.name}
                    </h4>
                    <span className="font-mono text-xs text-cyan-300 tracking-wider">
                      {cert.code}
                    </span>
                  </div>
                </div>

                {/* Card Bottom Panel */}
                <div className="border-t border-gray-900 pt-4 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gray-950 rounded-lg">
                      {renderCertIcon(cert.icon, cert.color)}
                    </div>
                    <span className="font-mono text-[10px] text-gray-400">
                      {cert.date}
                    </span>
                  </div>

                  {/* Verification symbol */}
                  <div className="text-[9px] font-mono text-cyan-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>VERIFY</span>
                    <ExternalLink className="h-3 w-3" />
                  </div>
                </div>

                {/* Technical Index */}
                <span className="absolute bottom-2.5 right-3 text-[7px] font-mono text-gray-700">
                  SEC_ID::{cert.id.toUpperCase()}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Future Certification Goals Placeholder Panel */}
        <div className="max-w-xl mx-auto bg-black/40 border border-dashed border-gray-800 rounded-2xl p-5 text-center space-y-2">
          <p className="font-mono text-xs text-gray-500 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <HelpCircle className="h-4.5 w-4.5 text-blue-500/60" />
            <span>Vault Expansion Blueprint Underway :</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-[9px] text-gray-400 bg-gray-900 border border-gray-800 px-2 py-0.5 rounded">
              AWS SOLUTIONS ARCHITECT
            </span>
            <span className="font-mono text-[9px] text-gray-400 bg-gray-900 border border-gray-800 px-2 py-0.5 rounded">
              HARSHICORP TERRAFORM ASSOCIATE
            </span>
            <span className="font-mono text-[9px] text-gray-400 bg-gray-900 border border-gray-800 px-2 py-0.5 rounded">
              AZ-305 ARCHITECT DESIGN
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
