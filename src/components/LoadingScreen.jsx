import React from 'react'
import { motion } from 'framer-motion'

const LoadingScreen = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-white via-soft-gray to-white flex items-center justify-center z-50">
      {/* Background Animation */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-primary-red rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, 50, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-96 h-96 bg-crimson rounded-full mix-blend-multiply filter blur-3xl opacity-10"
          animate={{
            x: [0, -50, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, delay: 2 }}
        />
      </motion.div>

      {/* Loading Content */}
      <motion.div
        className="text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo Animation */}
        <motion.div
          className="mb-8 inline-block"
          variants={itemVariants}
        >
          <motion.div
            className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-red to-crimson flex items-center justify-center text-white text-5xl font-bold shadow-2xl"
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                '0 0 0 0 rgba(193, 18, 31, 0.7)',
                '0 0 0 30px rgba(193, 18, 31, 0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            U
          </motion.div>
        </motion.div>

        {/* Name Animation */}
        <motion.div className="mb-6" variants={itemVariants}>
          <div className="text-4xl font-bold font-poppins">
            {['U', 'v', 'a', 'n', 't', 'h', 'i', 'k', 'a'].map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="text-primary-red"
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-gray-700 text-lg font-semibold mb-8"
          variants={itemVariants}
        >
          Loading Portfolio...
        </motion.p>

        {/* Loading Bars */}
        <motion.div
          className="flex justify-center gap-1 mb-6"
          variants={itemVariants}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 h-8 bg-gradient-to-t from-primary-red to-crimson rounded-full"
              animate={{
                height: [8, 32, 8],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.div>

        {/* Loading Text */}
        <motion.p
          className="text-gray-600 text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Preparing something awesome...
        </motion.p>
      </motion.div>
    </div>
  )
}

export default LoadingScreen
