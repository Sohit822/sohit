'use client';

import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaAward, FaUniversity } from 'react-icons/fa';
import { personalInfo } from '@/data/personal';
import { education } from '@/data/education';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const currentEducation = education[0]; // B.Tech

  return (
    <section id="about" className="section-padding bg-background-secondary">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent-turquoise to-accent-purple mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Get to know more about my journey, education, and passion for technology
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Personal Info */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Introduction */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-2xl font-semibold mb-4 text-accent-turquoise">Introduction</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {personalInfo.summary}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  I'm passionate about creating elegant solutions to complex problems and continuously learning new technologies to stay at the forefront of software development.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl text-center"
                >
                  <FaGraduationCap className="text-3xl text-accent-turquoise mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{currentEducation.cgpa}</div>
                  <div className="text-sm text-gray-400">CGPA</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl text-center"
                >
                  <FaCode className="text-3xl text-accent-purple mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">400+</div>
                  <div className="text-sm text-gray-400">DSA Problems</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl text-center"
                >
                  <FaAward className="text-3xl text-accent-electric mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">5</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass p-4 rounded-xl text-center"
                >
                  <FaUniversity className="text-3xl text-accent-turquoise mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">2026</div>
                  <div className="text-sm text-gray-400">Graduation</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Education & Interests */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Current Education */}
              <div className="glass p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <FaGraduationCap className="text-2xl text-accent-turquoise mr-3" />
                  <h3 className="text-xl font-semibold text-accent-turquoise">Current Education</h3>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-semibold text-white">{currentEducation.degree}</h4>
                  <p className="text-gray-300">{currentEducation.institution}</p>
                  <p className="text-gray-400">{currentEducation.year} • CGPA: {currentEducation.cgpa}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{currentEducation.description}</p>
                </div>
              </div>

              {/* Interests & Coursework */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-accent-purple">Areas of Interest</h3>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {personalInfo.coursework.slice(0, 6).map((course, index) => (
                    <motion.div
                      key={course}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-background-secondary px-3 py-2 rounded-lg text-sm text-gray-300 text-center"
                    >
                      {course}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-accent-electric">Let's Connect</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <span className="text-accent-turquoise mr-3">📧</span>
                    <span>{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="text-accent-turquoise mr-3">📱</span>
                    <span>{personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="text-accent-turquoise mr-3">📍</span>
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;