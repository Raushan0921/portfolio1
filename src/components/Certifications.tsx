import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { CERTIFICATIONS } from '../constants/data';

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-primary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute left-1/3 bottom-0 w-80 h-80 bg-neon-blue rounded-full blur-3xl"
          animate={{ scale: [0.8, 1.2, 0.8], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute right-1/4 top-1/4 w-96 h-96 bg-neon-purple rounded-full blur-3xl"
          animate={{ scale: [1.2, 0.8, 1.2], y: [50, -50, 50] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Certifications & Awards
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              key={cert.id}
              variants={staggerItem}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gradient-to-br from-secondary/50 via-secondary/30 to-primary/50 border border-neon-blue/20 rounded-xl overflow-hidden hover:border-neon-purple/50 transition-all duration-300 backdrop-blur-sm"
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-neon-blue/0 via-neon-purple/0 to-neon-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Content */}
              <div className="relative p-8">
                {/* Icon */}
                <motion.div
                  className="text-5xl mb-4"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {cert.icon}
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors duration-300">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-neon-purple font-semibold mb-2">{cert.issuer}</p>

                {/* Date */}
                <p className="text-gray-400 text-sm flex items-center gap-2">
                  <svg className="w-4 h-4 text-neon-blue" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.5 2a1 1 0 011 1v1h1V3a1 1 0 011-1h4a1 1 0 011 1v1h1V3a1 1 0 011 1v2h1.5a1.5 1.5 0 011.5 1.5v12a1.5 1.5 0 01-1.5 1.5H2.5a1.5 1.5 0 01-1.5-1.5v-12A1.5 1.5 0 012.5 5H4V3a1 1 0 011-1zm6.5 4H5v11h11V6z" clipRule="evenodd" />
                  </svg>
                  {cert.date}
                </p>

                {/* Hover effect line */}
                <motion.div
                  className="mt-4 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                />
              </div>

              {/* Corner accent */}
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-neon-blue/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-10 bg-gradient-to-r from-primary/40 via-secondary/40 to-primary/40 border border-gradient-to-r border-neon-blue/20 rounded-2xl text-center backdrop-blur-sm"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Professional Development</h3>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
            I am committed to continuous learning and professional growth. These certifications represent my dedication to mastering cutting-edge technologies and industry best practices in web development, machine learning, and software engineering.
          </p>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {['Certified Learner', 'Self-Motivated', 'Fast Learner', 'Problem Solver'].map((badge, idx) => (
              <motion.span
                key={idx}
                variants={staggerItem}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 rounded-full text-neon-blue text-sm font-semibold hover:border-neon-blue/70 transition-all duration-300"
              >
                ✨ {badge}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
