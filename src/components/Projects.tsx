'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaReact, FaPython, FaNodeJs, FaAws, FaDatabase, FaCode } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiVite, SiNextdotjs, SiMongodb, SiPostgresql, SiFirebase, SiPrisma } from 'react-icons/si';
import { projects } from '@/data/projects';
import { Project } from '@/types';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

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

  const getTechnologyIcon = (tech: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'React': <FaReact className="text-blue-400" />,
      'TypeScript': <SiTypescript className="text-blue-600" />,
      'JavaScript': <FaReact className="text-yellow-400" />,
      'Python': <FaPython className="text-green-400" />,
      'Node.js': <FaNodeJs className="text-green-500" />,
      'Next.js': <SiNextdotjs className="text-white" />,
      'Tailwind CSS': <SiTailwindcss className="text-cyan-400" />,
      'Vite': <SiVite className="text-purple-400" />,
      'MongoDB': <SiMongodb className="text-green-500" />,
      'PostgreSQL': <SiPostgresql className="text-blue-400" />,
      'Firebase': <SiFirebase className="text-yellow-500" />,
      'Prisma': <SiPrisma className="text-teal-400" />,
      'AWS Lambda': <FaAws className="text-orange-400" />,
      'REST APIs': <FaDatabase className="text-gray-400" />,
    };
    return icons[tech] || <FaCode className="text-gray-400" />;
  };

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="section-padding bg-background-secondary">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-accent-turquoise to-accent-purple mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A showcase of my best work, demonstrating expertise in full-stack development and modern technologies
            </p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="mb-16">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  onClick={() => setSelectedProject(project.id)}
                  className="glass p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-2xl group"
                >
                  {/* Project Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-turquoise transition-colors duration-200">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-2">
                        <span className="bg-accent-turquoise bg-opacity-20 text-accent-turquoise px-2 py-1 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-gray-400 hover:text-white transition-colors duration-200"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaGithub size={20} />
                        </motion.a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <FaExternalLinkAlt size={18} />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Project Description */}
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <motion.div
                        key={tech}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center space-x-2 bg-background-secondary px-3 py-1 rounded-lg text-sm text-gray-300"
                      >
                        <span className="text-xs">{getTechnologyIcon(tech)}</span>
                        <span>{tech}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Project Image Placeholder */}
                  <div className="bg-gradient-to-br from-background-tertiary to-background-secondary rounded-lg h-32 flex items-center justify-center mb-4 group-hover:from-accent-turquoise group-hover:to-accent-purple transition-all duration-300">
                    <div className="text-4xl text-gray-600 group-hover:text-white transition-colors duration-300">
                      {getTechnologyIcon(project.technologies[0])}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-semibold mb-8 text-center text-gray-300">
                Other <span className="gradient-text">Projects</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {otherProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.02, 
                      y: -3,
                      transition: { duration: 0.2 }
                    }}
                    className="glass p-5 rounded-lg transition-all duration-300 hover:shadow-xl"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-semibold text-white">
                        {project.title}
                      </h4>
                      <div className="flex space-x-2">
                        {project.githubUrl && (
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            className="text-gray-400 hover:text-white transition-colors duration-200"
                          >
                            <FaGithub size={16} />
                          </motion.a>
                        )}
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            className="text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
                          >
                            <FaExternalLinkAlt size={14} />
                          </motion.a>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-background-secondary px-2 py-1 rounded text-xs text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <motion.a
              href="https://github.com/Sohit822"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-turquoise to-accent-electric text-black px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200"
            >
              <FaGithub />
              <span>View All Projects on GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;