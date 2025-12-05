'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaDownload, FaArrowDown } from 'react-icons/fa';
import { personalInfo } from '@/data/personal';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background-secondary">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent-purple rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-accent-turquoise rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-electric rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container-custom section-padding relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Greeting */}
          <motion.div
            variants={itemVariants}
            className="mb-6"
          >
            <span className="text-accent-turquoise font-mono text-lg">Hi, my name is</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 font-display"
          >
            <span className="gradient-text">{personalInfo.name}</span>
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 font-medium"
          >
            {personalInfo.title}
          </motion.h2>

          {/* Summary */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            {personalInfo.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.button
              onClick={handleScrollToContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-accent-turquoise to-accent-electric text-black px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2 cursor-pointer"
            >
              <FaEnvelope />
              <span>Get In Touch</span>
            </motion.button>
            
            <motion.a
              href="/resume.pdf"
              download="Sohit_Singh_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-accent-purple text-accent-purple px-8 py-3 rounded-lg font-semibold hover:bg-accent-purple hover:text-white transition-all duration-200 flex items-center space-x-2"
            >
              <FaDownload />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center space-x-6 mb-12"
          >
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <FaGithub size={24} />
            </motion.a>
            
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
            >
              <FaLinkedin size={24} />
            </motion.a>
            
            <motion.a
              href={`tel:${personalInfo.phone}`}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
            >
              <FaPhone size={24} />
            </motion.a>
          </motion.div>

          {/* Coding Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-accent-turquoise">400+</div>
              <div className="text-sm text-gray-400">LeetCode Problems</div>
            </div>
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-accent-purple">3⭐</div>
              <div className="text-sm text-gray-400">HackerRank DSA</div>
            </div>
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-accent-electric">5</div>
              <div className="text-sm text-gray-400">Projects</div>
            </div>
            <div className="glass p-4 rounded-lg">
              <div className="text-2xl font-bold text-accent-turquoise">7.24</div>
              <div className="text-sm text-gray-400">CGPA</div>
            </div>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            variants={itemVariants}
            className="animate-bounce"
          >
            <motion.button
              onClick={handleScrollToAbout}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
            >
              <FaArrowDown size={20} />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-accent-turquoise rounded-full animate-float opacity-60"></div>
      <div className="absolute top-1/3 right-10 w-6 h-6 bg-accent-purple rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/4 left-20 w-3 h-3 bg-accent-electric rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
    </section>
  );
};

export default Hero;