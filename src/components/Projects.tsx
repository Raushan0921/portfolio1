import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { PROJECTS } from '../constants/data';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-secondary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute left-1/2 top-0 w-96 h-96 bg-neon-blue rounded-full blur-3xl"
          animate={{ y: [0, 100, 0], x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Highlighted Projects
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              whileHover={{ y: -10 }}
              className="group bg-gradient-to-br from-primary/50 via-primary/30 to-primary border border-neon-blue/20 rounded-2xl overflow-hidden hover:border-neon-blue/50 transition-all duration-300 backdrop-blur-sm"
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  <motion.div
                    className="flex-shrink-0 text-5xl opacity-10 group-hover:opacity-30 transition-opacity duration-300"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {idx === 0 ? '🤖' : idx === 1 ? '🏨' : '📊'}
                  </motion.div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-neon-blue font-semibold text-sm mb-3">Key Features</p>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-neon-purple flex-shrink-0 mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Impact */}
                <div className="mb-6 p-4 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-neon-blue/20 rounded-lg">
                  <p className="text-neon-blue font-semibold text-sm">Impact</p>
                  <p className="text-gray-300 mt-1">{project.impact}</p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 rounded-full text-neon-blue text-xs font-semibold"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* CTA */}
                <motion.div
                  className="mt-6 pt-6 border-t border-neon-blue/20 flex gap-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    href={project.link}
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 text-neon-blue hover:text-neon-pink transition-colors font-semibold"
                  >
                    View Project
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.a>
                </motion.div>
              </div>

              {/* Hover border effect */}
              <motion.div
                className="h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
