import { motion } from 'framer-motion';
import { fadeInUp } from '../utils/animations';
import { EDUCATION } from '../constants/data';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-secondary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute right-0 bottom-1/3 w-96 h-96 bg-neon-pink rounded-full blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Education
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        {/* Vertical Timeline */}
        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="flex gap-6">
                {/* Timeline visual */}
                <div className="flex flex-col items-center">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="w-14 h-14 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full flex items-center justify-center text-white text-2xl flex-shrink-0 border-2 border-secondary shadow-lg"
                  >
                    {edu.icon}
                  </motion.div>
                  {idx !== EDUCATION.length - 1 && (
                    <div className="w-1 h-20 bg-gradient-to-b from-neon-blue/50 to-transparent mt-2" />
                  )}
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ y: -5, boxShadow: '0 0 25px rgba(0, 212, 255, 0.2)' }}
                  className="flex-1 bg-gradient-to-br from-primary/40 to-primary/20 border border-neon-blue/20 rounded-xl p-6 backdrop-blur-sm hover:border-neon-blue/50 transition-all duration-300 mb-4"
                >
                  <div className="mb-2">
                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-neon-blue font-semibold">{edu.institution}</p>
                  </div>

                  <p className="text-gray-400 text-sm mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-neon-purple" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1 4.5 4.5 0 11-4.814 6.98z" />
                    </svg>
                    {edu.duration || edu.year}
                  </p>

                  {edu.status && (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-block px-3 py-1 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 rounded-full text-neon-blue text-xs font-semibold mb-3"
                    >
                      {edu.status}
                    </motion.div>
                  )}

                  {edu.cgpa && (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-block px-3 py-1 bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border border-neon-purple/30 rounded-full text-neon-purple text-xs font-semibold ml-2"
                    >
                      CGPA: {edu.cgpa}
                    </motion.div>
                  )}

                  {/* Decoration */}
                  <motion.div
                    className="mt-4 h-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {[
            { label: 'Degrees', value: '2', icon: '🎓' },
            { label: 'CGPA (BCA)', value: '7.34', icon: '📊' },
            { label: 'Certifications', value: '4', icon: '🏆' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-secondary/50 to-primary/50 border border-neon-blue/20 rounded-xl p-6 text-center hover:border-neon-blue/50 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-neon-blue font-bold text-2xl mb-1">{stat.value}</p>
              <p className="text-gray-300 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
