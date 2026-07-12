import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-scroll'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-soft-gray to-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-primary-red rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 50, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-72 h-72 bg-crimson rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Introduction */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="text-primary-red font-semibold text-lg tracking-widest uppercase">
                Welcome to my portfolio
              </p>
              <h1 className="text-5xl md:text-7xl font-bold font-poppins text-gray-900">
                Hello, I'm{' '}
                <span className="text-primary-red">Uvanthika</span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-2xl md:text-3xl font-semibold text-gray-700">
                MCA Student
              </p>
              <p className="text-xl md:text-2xl text-gray-600">
                Full Stack Developer
              </p>
              <p className="text-xl md:text-2xl text-gray-600">
                AI Enthusiast
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 max-w-lg leading-relaxed"
            >
              Building modern web applications and AI-powered solutions that solve real-world problems. Passionate about clean code, scalable architecture, and innovative technology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Link to="projects" smooth duration={500}>
                <button className="btn-primary group inline-flex items-center gap-2">
                  View Projects
                  <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
              <a href="#" className="btn-secondary">
                Download Resume
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={itemVariants}
              className="flex gap-6 pt-4"
            >
              <motion.a
                href="https://github.com/uvanthika27"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="text-2xl text-gray-700 hover:text-primary-red transition-colors"
              >
                <FiGithub />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/uvanthika-s-ba0aa0413/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="text-2xl text-gray-700 hover:text-primary-red transition-colors"
              >
                <FiLinkedin />
              </motion.a>
              <motion.a
                href="mailto:uvanthika0427@gmail.com"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="text-2xl text-gray-700 hover:text-primary-red transition-colors"
              >
                <FiMail />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Video */}
          <motion.div
            className="relative flex justify-center items-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full max-w-md">
              {/* Video Container */}
              <motion.div
                className="relative bg-black rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
              >
                <div className="aspect-video w-full h-full">
                  <video
                    width="100%"
                    height="100%"
                    controls
                    autoPlay
                    muted
                    loop
                    className="rounded-2xl w-full h-full object-cover"
                  >
                    <source src="/videos/my-video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </motion.div>

              {/* Video Label */}
              <motion.p
                className="text-center mt-6 text-gray-700 font-semibold"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Watch my journey and projects
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2 text-gray-600">
          <p className="text-sm font-semibold">Scroll to explore</p>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
