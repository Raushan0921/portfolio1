import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { EXPERIENCE } from '../constants/data';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-primary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute -left-40 top-1/3 w-80 h-80 bg-neon-purple rounded-full blur-3xl"
          animate={{ y: [0, 80, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Professional Experience
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="space-y-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
        >
          {EXPERIENCE.map((exp, idx) => (
            <motion.div key={exp.id} variants={staggerItem} className="relative">
              {/* Timeline connector */}
              {idx !== EXPERIENCE.length - 1 && (
                <div className="hidden md:block absolute left-8 top-24 w-1 h-12 bg-gradient-to-b from-neon-blue to-transparent" />
              )}

              {/* Timeline dot */}
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 border-2 border-primary"
                  >
                    💼
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex-1 bg-gradient-to-br from-secondary/50 to-secondary/30 border border-neon-blue/20 rounded-xl p-6 md:p-8 backdrop-blur-sm hover:border-neon-blue/50 transition-all duration-300"
                >
                  <div className="mb-3">
                    <h3 className="text-2xl font-bold text-neon-blue mb-1">{exp.position}</h3>
                    <p className="text-lg text-gray-300 font-semibold">{exp.company}</p>
                  </div>

                  <p className="text-neon-purple font-semibold mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1 4.5 4.5 0 11-4.814 6.98z" />
                    </svg>
                    {exp.duration}
                  </p>

                  <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <motion.span
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        className="px-3 py-1 bg-gradient-to-r from-neon-blue/15 to-neon-purple/15 border border-neon-purple/30 rounded-full text-neon-purple text-xs font-semibold"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-gradient-to-r from-primary/50 via-primary/40 to-primary/50 border border-neon-blue/20 rounded-xl"
        >
          <p className="text-gray-300 text-lg">
            Currently pursuing my <span className="text-neon-blue font-semibold">Master of Computer Applications</span> at Noida International University while actively exploring opportunities to work on cutting-edge projects in web development and machine learning.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
