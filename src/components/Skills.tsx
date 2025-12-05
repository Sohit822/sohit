'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCode, FaDatabase, FaTools, FaLaptopCode, FaBrain } from 'react-icons/fa';
import { skills } from '@/data/skills';
import { Skill } from '@/types';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: <FaBrain /> },
    { id: 'languages', name: 'Languages', icon: <FaCode /> },
    { id: 'frontend', name: 'Frontend', icon: <FaLaptopCode /> },
    { id: 'backend', name: 'Backend', icon: <FaDatabase /> },
    { id: 'database', name: 'Database', icon: <FaDatabase /> },
    { id: 'tools', name: 'Tools', icon: <FaTools /> },
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'languages': return 'from-blue-500 to-cyan-500';
      case 'frontend': return 'from-purple-500 to-pink-500';
      case 'backend': return 'from-green-500 to-teal-500';
      case 'database': return 'from-orange-500 to-red-500';
      case 'tools': return 'from-yellow-500 to-orange-500';
      default: return 'from-accent-turquoise to-accent-purple';
    }
  };

  const getSkillLevelColor = (level: number) => {
    if (level >= 9) return 'bg-green-500';
    if (level >= 7) return 'bg-yellow-500';
    if (level >= 5) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <section id="skills" className="section-padding">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent-turquoise to-accent-purple mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Technologies and tools I work with to build amazing applications
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? `bg-gradient-to-r ${getCategoryColor(category.id)} text-white shadow-lg`
                    : 'glass text-gray-300'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="wait">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  whileHover={{ 
                    scale: 1.05, 
                    transition: { duration: 0.2 }
                  }}
                  className="glass p-6 rounded-xl cursor-pointer shadow-lg"
                >
                  {/* Skill Icon/Initials */}
                  <div className="flex items-center justify-center mb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getCategoryColor(skill.category)} flex items-center justify-center text-white font-bold text-lg`}>
                      {skill.name.substring(0, 2).toUpperCase()}
                    </div>
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-white font-semibold text-center mb-2">
                    {skill.name}
                  </h3>

                  {/* Skill Level Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Proficiency</span>
                      <span>{skill.level}/10</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level * 10}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-2 rounded-full ${getSkillLevelColor(skill.level)}`}
                      />
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(skill.category)} bg-opacity-20 text-white`}>
                      {skill.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Skills Summary */}
          <motion.div
            variants={itemVariants}
            className="mt-16 glass p-8 rounded-xl text-center"
          >
            <h3 className="text-2xl font-semibold mb-4 text-accent-turquoise">
              Always Learning & Growing
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies. 
              Currently exploring advanced TypeScript patterns, cloud architecture, and machine learning integration.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              {['React 19', 'Next.js 15', 'TypeScript 5', 'Node.js 20', 'AWS', 'Docker'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-background-secondary rounded-full text-sm text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;