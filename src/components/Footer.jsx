import React from 'react'
import { motion } from 'framer-motion'
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { Link } from 'react-scroll'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid md:grid-cols-3 gap-12 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-primary-red">Uvanthika</h3>
            <p className="text-gray-400 leading-relaxed">
              MCA Student | Full Stack Developer | AI Enthusiast
            </p>
            <p className="text-gray-400 text-sm">
              Building innovative solutions through code and creativity.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <div className="space-y-2">
              {['Hero', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <Link
                  key={link}
                  to={link.toLowerCase()}
                  smooth={true}
                  duration={500}
                  className="block text-gray-400 hover:text-primary-red transition-colors cursor-pointer text-sm"
                >
                  ↓ {link}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-semibold text-lg">Connect</h4>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/uvanthika27"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-red text-white flex items-center justify-center hover:bg-crimson transition-all"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiGithub size={20} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/uvanthika-s-ba0aa0413/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-red text-white flex items-center justify-center hover:bg-crimson transition-all"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiLinkedin size={20} />
              </motion.a>
              <motion.a
                href="mailto:uvanthika0427@gmail.com"
                className="w-10 h-10 rounded-full bg-primary-red text-white flex items-center justify-center hover:bg-crimson transition-all"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiMail size={20} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="border-t border-gray-700 my-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Copyright */}
          <motion.div
            variants={itemVariants}
            className="text-center md:text-left text-gray-400 text-sm"
          >
            <p>
              © {currentYear} <span className="text-primary-red font-semibold">Uvanthika</span>
            </p>
            <p className="mt-1">Designed & Developed by Uvanthika</p>
          </motion.div>

          {/* Back to Top Button */}
          <motion.div variants={itemVariants}>
            <Link
              to="hero"
              smooth={true}
              duration={500}
              className="cursor-pointer"
            >
              <motion.button
                className="flex items-center gap-2 px-6 py-2 bg-primary-red hover:bg-crimson rounded-full transition-all text-white font-semibold"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiArrowUp size={20} />
                Back to Top
              </motion.button>
            </Link>
          </motion.div>

          {/* Footer Message */}
          <motion.div
            variants={itemVariants}
            className="text-center md:text-right text-gray-400 text-sm"
          >
            <p>Made with</p>
            <p className="text-primary-red font-semibold">❤️ React & Passion</p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
