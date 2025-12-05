'use client';

import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaSchool, FaCalendarAlt, FaAward } from 'react-icons/fa';
import { education } from '@/data/education';

const Education = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        duration: 1,
        ease: "easeInOut" as const
      }
    }
  };

  const getEducationIcon = (index: number) => {
    if (index === 0) return <FaUniversity className="text-accent-turquoise" />;
    if (index === 1) return <FaSchool className="text-accent-purple" />;
    return <FaGraduationCap className="text-accent-electric" />;
  };

  const getEducationColor = (index: number) => {
    if (index === 0) return 'border-accent-turquoise bg-accent-turquoise';
    if (index === 1) return 'border-accent-purple bg-accent-purple';
    return 'border-accent-electric bg-accent-electric';
  };

  return (
    <section id="education" className="section-padding">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Education & <span className="gradient-text">Achievements</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent-turquoise to-accent-purple mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              My academic journey and educational milestones
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <motion.div
              variants={lineVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-turquoise via-accent-purple to-accent-electric origin-top"
            />

            {/* Education Items */}
            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className={`absolute left-0 w-16 h-16 rounded-full border-4 ${getEducationColor(index)} bg-opacity-20 flex items-center justify-center backdrop-blur-sm`}
                  >
                    <div className="text-2xl">
                      {getEducationIcon(index)}
                    </div>
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.02, 
                      x: 10,
                      transition: { duration: 0.2 }
                    }}
                    className="ml-24 glass p-6 rounded-xl hover:shadow-2xl transition-all duration-300"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {edu.degree}
                        </h3>
                        <div className="flex items-center space-x-4 text-gray-400">
                          <div className="flex items-center space-x-2">
                            <FaUniversity className="text-accent-turquoise" />
                            <span>{edu.institution}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <FaCalendarAlt className="text-accent-purple" />
                            <span>{edu.year}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {(edu.cgpa || edu.percentage) && (
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="bg-gradient-to-r from-accent-turquoise to-accent-purple text-black px-3 py-1 rounded-full font-bold text-sm"
                          >
                            {edu.cgpa ? `CGPA: ${edu.cgpa}` : `${edu.percentage}%`}
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {edu.description && (
                      <p className="text-gray-300 leading-relaxed mb-4">
                        {edu.description}
                      </p>
                    )}

                    {/* Achievement Badge */}
                    {(edu.cgpa && parseFloat(edu.cgpa) >= 7) || (edu.percentage && parseFloat(edu.percentage) >= 90) ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + index * 0.2 }}
                        className="inline-flex items-center space-x-2 bg-yellow-500 bg-opacity-20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        <FaAward />
                        <span>Outstanding Performance</span>
                      </motion.div>
                    ) : null}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Additional Achievements */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass p-8 rounded-xl text-center"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-accent-turquoise to-accent-purple rounded-full mb-4"
            >
              <FaAward className="text-2xl text-black" />
            </motion.div>
            <h3 className="text-2xl font-semibold mb-4 text-accent-turquoise">
              Academic Excellence
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Throughout my academic journey, I've maintained consistently high performance with 
              exceptional scores in mathematics and science. My strong foundation in problem-solving 
              and analytical thinking has been instrumental in my success in competitive programming 
              and software development.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-background-secondary p-4 rounded-lg">
                <div className="text-2xl font-bold text-accent-turquoise">98.8%</div>
                <div className="text-sm text-gray-400">Class 12</div>
              </div>
              <div className="bg-background-secondary p-4 rounded-lg">
                <div className="text-2xl font-bold text-accent-purple">98%</div>
                <div className="text-sm text-gray-400">Class 10</div>
              </div>
              <div className="bg-background-secondary p-4 rounded-lg">
                <div className="text-2xl font-bold text-accent-electric">7.24</div>
                <div className="text-sm text-gray-400">B.Tech CGPA</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;