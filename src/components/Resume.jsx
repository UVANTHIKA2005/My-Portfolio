import React from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiEye } from 'react-icons/fi'

const Resume = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Resume
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Download or view my full resume
          </motion.p>
        </motion.div>

        {/* Resume Preview Card */}
        <motion.div
          className="glass p-8 rounded-lg mb-8 border border-white/20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Resume Preview Container */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 min-h-96 flex items-center justify-center mb-8 hover:shadow-lg transition-all">
            <div className="text-center">
              <div className="text-8xl mb-4">📄</div>
              <p className="text-gray-700 font-semibold text-lg mb-2">Resume Preview</p>
              <p className="text-gray-600">Upload your resume PDF to display it here</p>
            </div>
          </div>

          {/* Resume Details */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <motion.div
              className="p-4 bg-gradient-to-br from-white to-soft-gray rounded-lg border border-gray-100"
              whileHover={{ y: -5 }}
            >
              <p className="text-sm font-semibold text-primary-red uppercase tracking-widest mb-2">
                Format
              </p>
              <p className="text-gray-900 font-bold text-lg">PDF</p>
            </motion.div>
            <motion.div
              className="p-4 bg-gradient-to-br from-white to-soft-gray rounded-lg border border-gray-100"
              whileHover={{ y: -5 }}
            >
              <p className="text-sm font-semibold text-primary-red uppercase tracking-widest mb-2">
                Last Updated
              </p>
              <p className="text-gray-900 font-bold text-lg">2026</p>
            </motion.div>
            <motion.div
              className="p-4 bg-gradient-to-br from-white to-soft-gray rounded-lg border border-gray-100"
              whileHover={{ y: -5 }}
            >
              <p className="text-sm font-semibold text-primary-red uppercase tracking-widest mb-2">
                Language
              </p>
              <p className="text-gray-900 font-bold text-lg">English</p>
            </motion.div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 flex-wrap justify-center">
            <motion.a
              href="/documents/resume.pdf"
              download="uvanthika-resume.pdf"
              className="btn-primary inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiDownload />
              Download Resume
            </motion.a>
            <motion.a
              href="/documents/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiEye />
              View Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Resume Sections Preview */}
        <div className="space-y-6">
          <motion.div
            className="glass p-6 rounded-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1 h-8 bg-primary-red rounded-full"></div>
              Resume Highlights
            </h3>
            <div className="space-y-4">
              <div className="border-l-4 border-primary-red pl-4">
                <p className="font-bold text-gray-900">Education</p>
                <p className="text-gray-700">MCA - College of Engineering, Guindy (CEG), Anna University</p>
              </div>
              <div className="border-l-4 border-primary-red pl-4">
                <p className="font-bold text-gray-900">Skills</p>
                <p className="text-gray-700">JavaScript, React, Node.js, MongoDB, AI/ML, Cloud</p>
              </div>
              <div className="border-l-4 border-primary-red pl-4">
                <p className="font-bold text-gray-900">Projects</p>
                <p className="text-gray-700">AI PDF Chat Application, FaceFence Hostel Guard, and more</p>
              </div>
            </div>
          </motion.div>

          {/* Download Note */}
          <motion.div
            className="glass p-6 rounded-lg bg-gradient-to-r from-primary-red/10 to-crimson/10 border-l-4 border-primary-red"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Resume
