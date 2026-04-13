import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { SKILLS } from '../constants/data';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-primary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute right-0 top-1/2 w-96 h-96 bg-neon-purple rounded-full blur-3xl"
          animate={{ x: [50, -50, 50] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {SKILLS.map((skillSet) => (
            <motion.div
              key={skillSet.id}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group bg-gradient-to-br from-secondary to-primary border border-neon-blue/20 rounded-xl p-8 backdrop-blur-sm hover:border-neon-blue/50 transition-all duration-300"
            >
              {/* Category Title */}
              <h3 className="text-xl font-semibold mb-6 text-neon-blue group-hover:text-neon-pink transition-colors duration-300">
                {skillSet.category}
              </h3>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-3">
                {skillSet.items.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 rounded-lg text-gray-200 font-medium text-sm hover:border-neon-blue/70 hover:text-neon-blue transition-all duration-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>

              {/* Hover effect indicator */}
              <motion.div
                className="mt-6 h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                layoutId={`skill-${skillSet.id}`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Grid - Alternative visual */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Python', level: 85, icon: '🐍' },
            { label: 'JavaScript', level: 80, icon: '📜' },
            { label: 'Machine Learning', level: 75, icon: '🤖' },
            { label: 'React', level: 78, icon: '⚛️' },
            { label: 'Data Structures', level: 88, icon: '🏗️' },
            { label: 'Web Design', level: 82, icon: '🎨' },
            { label: 'SQL', level: 80, icon: '🗄️' },
            { label: 'C/C++', level: 85, icon: '⚙️' },
          ].map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-secondary rounded-lg p-4 text-center border border-neon-blue/20 hover:border-neon-blue/50 transition-colors"
            >
              <div className="text-3xl mb-2">{skill.icon}</div>
              <p className="text-gray-300 font-semibold text-sm mb-2">{skill.label}</p>
              <div className="w-full bg-primary rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                />
              </div>
              <p className="text-neon-blue text-xs mt-2 font-semibold">{skill.level}%</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
