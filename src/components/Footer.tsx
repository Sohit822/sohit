'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaHeart, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '@/data/personal';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-secondary border-t border-gray-800">
      <div className="container-custom section-padding">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold gradient-text cursor-pointer"
                onClick={scrollToTop}
              >
                Sohit Singh
              </motion.div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {personalInfo.title}
              </p>
              <div className="flex space-x-4">
                <motion.a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <FaGithub size={20} />
                </motion.a>
                <motion.a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-blue-400 transition-colors duration-200"
                >
                  <FaLinkedin size={20} />
                </motion.a>
                <motion.a
                  href={`mailto:${personalInfo.email}`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
                >
                  <FaEnvelope size={20} />
                </motion.a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <div className="space-y-2">
                {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    whileHover={{ x: 5 }}
                    className="block text-gray-400 hover:text-accent-turquoise transition-colors duration-200 text-sm"
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Contact Info</h3>
              <div className="space-y-3">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-400 hover:text-accent-turquoise transition-colors duration-200"
                >
                  <FaEnvelope size={14} />
                  <a href={`mailto:${personalInfo.email}`} className="text-sm hover:underline">
                    {personalInfo.email}
                  </a>
                </motion.div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-3 text-gray-400 hover:text-accent-purple transition-colors duration-200"
                >
                  <FaPhone size={14} />
                  <a href={`tel:${personalInfo.phone}`} className="text-sm hover:underline">
                    {personalInfo.phone}
                  </a>
                </motion.div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <FaMapMarkerAlt size={14} />
                  <span className="text-sm">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Coding Profiles */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Coding Profiles</h3>
              <div className="space-y-2">
                <motion.a
                  href={personalInfo.codingProfiles.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="block text-gray-400 hover:text-yellow-500 transition-colors duration-200 text-sm"
                >
                  LeetCode ({personalInfo.codingProfiles.leetcode.problems}+ problems)
                </motion.a>
                <motion.a
                  href={personalInfo.codingProfiles.hackerrank.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="block text-gray-400 hover:text-green-500 transition-colors duration-200 text-sm"
                >
                  HackerRank ({personalInfo.codingProfiles.hackerrank.stars}⭐)
                </motion.a>
                <motion.a
                  href={personalInfo.codingProfiles.gfg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 5 }}
                  className="block text-gray-400 hover:text-green-600 transition-colors duration-200 text-sm"
                >
                  GeeksforGeeks
                </motion.a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-800 my-8"></div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>
                © {currentYear} Sohit Singh. All rights reserved.
              </p>
              <p className="mt-1">
                Built with <FaHeart className="inline text-red-500 animate-pulse" /> using Next.js, TypeScript & Tailwind CSS
              </p>
            </div>

            {/* Back to Top Button */}
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="bg-gradient-to-r from-accent-turquoise to-accent-purple text-black px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
            >
              Back to Top ↑
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;