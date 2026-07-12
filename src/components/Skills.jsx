import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiServer, FiDatabase, FiCpu, FiGitBranch } from 'react-icons/fi'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: FiCode,
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Backend',
      icon: FiServer,
      skills: ['Node.js', 'Express.js', 'Java', 'JavaScript'],
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'Database',
      icon: FiDatabase,
      skills: ['MongoDB', 'MySQL'],
      color: 'from-yellow-400 to-yellow-600',
    },
    {
      title: 'AI & Cloud',
      icon: FiCpu,
      skills: ['Python', 'LangChain', 'Ollama', 'AWS', 'OpenAI'],
      color: 'from-purple-400 to-purple-600',
    },
    {
      title: 'Tools',
      icon: FiGitBranch,
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'],
      color: 'from-pink-400 to-pink-600',
    },
  ]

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
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-soft-gray to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Skills & Technologies
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Tools and technologies I work with
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={categoryIndex}
                variants={itemVariants}
                className="group"
                whileHover={{ y: -10 }}
              >
                <div className="glass p-8 rounded-lg h-full hover:shadow-2xl transition-all duration-300 border border-white/20">
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        className="bg-gradient-to-br from-white to-gray-50 p-3 rounded-lg border border-gray-100 text-center hover:border-primary-red transition-all duration-300"
                        whileHover={{
                          scale: 1.05,
                          boxShadow: '0 0 20px rgba(193, 18, 31, 0.2)',
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{
                          opacity: 1,
                          scale: 1,
                        }}
                        transition={{
                          delay: skillIndex * 0.1,
                          duration: 0.4,
                        }}
                      >
                        <p className="text-sm font-semibold text-gray-700 group-hover:text-primary-red transition-colors">
                          {skill}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-br opacity-0 group-hover:opacity-10 pointer-events-none"
                    initial={{ backgroundImage: 'none' }}
                  />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          className="mt-16 glass p-8 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="w-1 h-8 bg-primary-red rounded-full"></div>
            Additional Skills
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Data Structures & Algorithms', desc: 'Proficient in DSA concepts and problem-solving' },
              { title: 'API Development', desc: 'RESTful API design and integration' },
              { title: 'Responsive Design', desc: 'Mobile-first, cross-browser compatible design' },
              { title: 'Version Control', desc: 'Git workflows and collaboration' },
              { title: 'Testing', desc: 'Unit testing and debugging' },
              { title: 'UI/UX Principles', desc: 'User-centric design thinking' },
            ].map((skill, index) => (
              <motion.div
                key={index}
                className="p-4 bg-gradient-to-br from-white to-soft-gray rounded-lg border border-gray-100"
                whileHover={{ x: 5 }}
              >
                <h4 className="font-semibold text-gray-900 mb-2">{skill.title}</h4>
                <p className="text-gray-600 text-sm">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
