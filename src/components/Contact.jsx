import React from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi'

const Contact = () => {

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'uvanthika0427@gmail.com',
      link: 'mailto:uvanthika0427@gmail.com',
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      value: '@uvanthika27',
      link: 'https://github.com/uvanthika27',
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      value: '/in/uvanthika-s-ba0aa0413/',
      link: 'https://www.linkedin.com/in/uvanthika-s-ba0aa0413/',
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Chennai, Tamil Nadu',
      link: null,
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
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Get In Touch
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle">
            Let's connect and create something amazing together
          </motion.p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h3
              variants={itemVariants}
              className="text-3xl font-bold text-gray-900 mb-6"
            >
              Contact Information
            </motion.h3>

            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex gap-4 items-start"
                >
                  <motion.div
                    className="flex-shrink-0 mt-1"
                    whileHover={{ scale: 1.2, rotate: 10 }}
                  >
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary-red text-white">
                      <Icon size={24} />
                    </div>
                  </motion.div>
                  <div className="flex-grow">
                    <p className="text-sm font-semibold text-gray-600 uppercase">
                      {info.label}
                    </p>
                    {info.link ? (
                      <a
                        href={info.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg text-gray-900 font-semibold hover:text-primary-red transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-lg text-gray-900 font-semibold">
                        {info.value}
                      </p>
                    )}
                  </div>
                </motion.div>
              )
            })}

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="pt-8 border-t border-gray-200"
            >
              <p className="text-sm font-semibold text-gray-600 uppercase mb-4">
                Connect with me
              </p>
              <div className="flex gap-4">
                {[
                  { icon: FiGithub, link: 'https://github.com/uvanthika27', label: 'GitHub' },
                  { icon: FiLinkedin, link: 'https://linkedin.com', label: 'LinkedIn' },
                  { icon: FiMail, link: 'mailto:uvanthika0427@gmail.com', label: 'Email' },
                ].map((social, index) => {
                  const SocialIcon = social.icon
                  return (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center h-12 w-12 rounded-full bg-primary-red text-white hover:bg-crimson transition-all"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      title={social.label}
                    >
                      <SocialIcon size={24} />
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
