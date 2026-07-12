import React from 'react'
import { motion } from 'framer-motion'
import { FiTarget, FiAward, FiHeart } from 'react-icons/fi'

const About = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  const features = [
    {
      icon: FiAward,
      title: 'Education',
      description: 'MCA at College of Engineering, Guindy (CEG), Anna University',
    },
    {
      icon: FiHeart,
      title: 'Interests',
      description: 'Full Stack Development, AI/ML, Web Technologies, Problem Solving',
    },
    {
      icon: FiTarget,
      title: 'Career Goal',
      description: 'Build impactful software combining clean design with efficient functionality',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            About Me
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Get to know me better
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              Hi! I'm <span className="font-bold text-primary-red">Uvanthika</span>, currently pursuing my Master of Computer Applications (MCA) at the College of Engineering, Guindy (CEG), Anna University.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              I enjoy building scalable web applications, AI-powered solutions, and solving challenging programming problems. I'm passionate about Full Stack Development, Artificial Intelligence, and continuously improving my technical skills.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              My goal is to build impactful software that combines clean design with efficient functionality. I believe in writing clean, maintainable code and creating user-centric solutions.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-700 leading-relaxed"
            >
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or working on AI-based solutions.
            </motion.p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass p-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-red text-white">
                        <Icon size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-700">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Stats Section */}
        
      </div>
    </section>
  )
}

export default About
