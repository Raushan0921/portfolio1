import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants/data';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Show success message
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-secondary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute -left-40 -top-40 w-96 h-96 bg-neon-blue rounded-full blur-3xl"
          animate={{ y: [0, 100, 0], x: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute -right-40 -bottom-40 w-96 h-96 bg-neon-purple rounded-full blur-3xl"
          animate={{ y: [0, -100, 0], x: [0, -50, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div {...fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-300 text-lg mb-12 max-w-2xl"
        >
          I'm always interested in exciting opportunities and collaborations. Feel free to reach out through any channel below.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/50 to-primary/30 border border-neon-blue/20 rounded-2xl p-8 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-neon-blue mb-6">Send me a message</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name field */}
              <motion.div whileHover={{ y: -2 }} className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-secondary/50 border border-neon-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 transition-colors duration-300"
                  required
                />
              </motion.div>

              {/* Email field */}
              <motion.div whileHover={{ y: -2 }} className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full px-4 py-3 bg-secondary/50 border border-neon-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 transition-colors duration-300"
                  required
                />
              </motion.div>

              {/* Subject field */}
              <motion.div whileHover={{ y: -2 }} className="relative">
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="w-full px-4 py-3 bg-secondary/50 border border-neon-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 transition-colors duration-300"
                  required
                />
              </motion.div>

              {/* Message field */}
              <motion.div whileHover={{ y: -2 }} className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={5}
                  className="w-full px-4 py-3 bg-secondary/50 border border-neon-blue/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 transition-colors duration-300 resize-none"
                  required
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 212, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple text-black font-semibold rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                Send Message
              </motion.button>

              {/* Success Message */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-gradient-to-r from-green-400/20 to-blue-400/20 border border-green-400/50 rounded-lg text-green-300 text-sm"
                >
                  ✓ Thank you! I'll get back to you soon.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Direct Contact */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-primary/50 to-primary/30 border border-neon-blue/20 rounded-2xl p-8 backdrop-blur-sm hover:border-neon-blue/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-neon-purple mb-6">Direct Contact</h3>

              <div className="space-y-4">
                {/* Email */}
                <motion.a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 group"
                >
                  <span className="text-3xl mt-1">✉️</span>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold group-hover:text-neon-blue transition-colors">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </motion.a>

                {/* Phone */}
                <motion.a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4 group"
                >
                  <span className="text-3xl mt-1">📱</span>
                  <div>
                    <p className="text-gray-400 text-sm">Phone</p>
                    <p className="text-white font-semibold group-hover:text-neon-blue transition-colors">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </motion.a>

                {/* Location */}
                <motion.div whileHover={{ x: 10 }} className="flex items-start gap-4">
                  <span className="text-3xl mt-1">📍</span>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white font-semibold">{PERSONAL_INFO.location}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-primary/50 to-primary/30 border border-neon-purple/20 rounded-2xl p-8 backdrop-blur-sm hover:border-neon-purple/50 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-neon-blue mb-6">Follow Me</h3>

              <motion.div
                className="grid grid-cols-2 gap-4"
                variants={staggerContainer}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
              >
                {SOCIAL_LINKS.map((link) => (
                  <motion.a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={staggerItem}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-br from-secondary/50 to-primary/50 border border-neon-blue/20 rounded-lg hover:border-neon-blue/50 hover:bg-gradient-to-br hover:from-neon-blue/10 hover:to-neon-purple/10 transition-all duration-300"
                  >
                    <span className="text-xl">{link.icon}</span>
                    <span className="text-white font-semibold text-sm">{link.name}</span>
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-300 text-lg mb-6">
            Whether you have a question or just want to chat about tech, feel free to reach out!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
