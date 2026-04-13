import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-secondary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute left-0 top-1/2 w-96 h-96 bg-neon-blue rounded-full blur-3xl"
          animate={{ x: [-50, 50, -50] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          <motion.div variants={staggerItem} className="space-y-4">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate developer and machine learning enthusiast currently pursuing my Master's degree in Computer Applications at Noida International University. With a strong foundation in both web development and machine learning, I create solutions that combine elegant design with intelligent algorithms.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              My journey spans from building responsive web applications to developing intelligent ML models. I believe in writing clean, maintainable code and continuously learning new technologies to stay ahead in this ever-evolving field.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or working on personal innovations that push the boundaries of what's possible with technology.
            </p>

            {/* Stats Card */}
            <motion.div
              whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0, 212, 255, 0.3)' }}
              className="bg-gradient-to-br from-primary/50 to-primary border border-neon-blue/20 rounded-xl p-6 backdrop-blur-sm mt-6"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-neon-blue">3+</p>
                  <p className="text-gray-400 text-sm">Projects</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-neon-purple">4</p>
                  <p className="text-gray-400 text-sm">Certifications</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-neon-pink">2+</p>
                  <p className="text-gray-400 text-sm">Years Learning</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Info */}
            <motion.div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-neon-blue">📍</span>
                <span>Greater Noida, India</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-neon-blue">🎓</span>
                <span>MCA (Pursuing) - Noida International University</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <span className="text-neon-blue">💼</span>
                <span>Web Developer & ML Enthusiast</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
