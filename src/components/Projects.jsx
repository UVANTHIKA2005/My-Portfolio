import React from 'react'
import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AI PDF Chat Application',
      subtitle: 'Retrieval-Augmented Generation (RAG)',
      description:
        'A Retrieval-Augmented Generation (RAG) application that allows users to upload PDF documents, ask questions, and receive AI-generated answers and summaries using modern LLM technologies.',
      image: '📄',
      technologies: ['React', 'Node.js','Express.js', 'LangChain', 'Ollama'],
      features: [
        'PDF Upload & Processing',
        'AI Question Answering',
        'Document Summarization',
        'Context Retrieval',
      ],
      github: 'https://github.com/uvanthika27/AI-PDF-Chat-RAG',
      colors: {
        bg: 'from-blue-100 to-blue-200',
        accent: 'text-blue-600',
      },
    },
    {
      id: 2,
      title: 'FaceFenceHostelGuard',
      subtitle: 'Face Recognition Attendance System',
      description:
        'A face recognition-based hostel attendance management system designed to automate attendance, improve security, and simplify hostel administration.',
      image: '👤',
      technologies: ['React', 'Node.js', 'MongoDB', 'Face Recognition', 'OpenCV'],
      features: [
        'Student Login',
        'Admin Dashboard',
        'Attendance Management',
        'Face Recognition Authentication',
      ],
      github: 'https://github.com/uvanthika27/Face-Fence-Hostel-Gaurd',
     
      colors: {
        bg: 'from-green-100 to-green-200',
        accent: 'text-green-600',
      },
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Featured Projects
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Showcase of my recent work
          </motion.p>
        </motion.div>

        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center glass p-8 rounded-lg hover:shadow-2xl transition-all duration-300">
                {/* Image Side */}
                <motion.div
                  className={`bg-gradient-to-br ${project.colors.bg} rounded-lg p-12 flex items-center justify-center min-h-80 ${
                    index % 2 === 1 ? 'md:order-2' : ''
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-9xl animate-bounce">{project.image}</div>
                </motion.div>

                {/* Content Side */}
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="text-sm font-semibold text-primary-red uppercase tracking-widest mb-2">
                      Project {project.id}
                    </p>
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-lg text-gray-600 font-semibold">
                      {project.subtitle}
                    </p>
                  </motion.div>

                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <p className="font-semibold text-gray-900 mb-3">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          className="px-4 py-2 bg-primary-red text-white rounded-full text-sm font-semibold"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-8">
                    <p className="font-semibold text-gray-900 mb-3">Key Features:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary-red font-bold text-lg">✓</span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 flex-wrap">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiGithub />
                      View Code
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-700 mb-4">Interested in more of my work?</p>
          <motion.a
            href="https://github.com/uvanthika27"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects on GitHub
            <FiExternalLink />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
