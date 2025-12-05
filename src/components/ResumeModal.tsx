'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaDownload, FaFileAlt, FaExternalLinkAlt, FaFilePdf } from 'react-icons/fa';
import { useState, useEffect } from 'react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const [pdfError, setPdfError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [fileType, setFileType] = useState<'pdf' | 'text' | 'unknown'>('unknown');

  useEffect(() => {
    if (isOpen) {
      setPdfError(false);
      setIsLoading(true);
      // Check file type
      checkFileType();
    }
  }, [isOpen]);

  const checkFileType = async () => {
    try {
      const response = await fetch('/resume.pdf');
      const contentType = response.headers.get('content-type');
      const text = await response.text();
      
      if (contentType?.includes('application/pdf')) {
        setFileType('pdf');
      } else if (text.startsWith('#') || text.includes('markdown') || text.includes('---')) {
        setFileType('text'); // It's actually markdown/text
      } else {
        setFileType('unknown');
      }
    } catch (error) {
      setFileType('unknown');
    }
  };

  const handleDownload = () => {
    // Create a temporary link element for download
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Sohit_Singh_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenInNewTab = () => {
    window.open('/resume.pdf', '_blank');
  };

  const handleIframeError = () => {
    setPdfError(true);
    setIsLoading(false);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring' as const, damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 className="text-xl font-semibold text-white">Resume Preview</h3>
              <div className="flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="bg-gradient-to-r from-accent-turquoise to-accent-electric text-black px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <FaDownload size={16} />
                  <span>Download</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <FaTimes size={24} />
                </motion.button>
              </div>
            </div>

            {/* PDF Preview */}
            <div className="flex-1 overflow-auto bg-gray-800 p-4">
              {isLoading && (
                <div className="flex items-center justify-center h-[600px]">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-turquoise mx-auto mb-4"></div>
                    <p className="text-gray-400">Loading resume preview...</p>
                  </div>
                </div>
              )}
              
              {fileType === 'pdf' && !pdfError ? (
                <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${isLoading ? 'hidden' : ''}`}>
                  <iframe
                    src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
                    className="w-full h-[600px] border-0"
                    title="Resume Preview"
                    onLoad={handleIframeLoad}
                    onError={handleIframeError}
                  />
                </div>
              ) : fileType === 'text' ? (
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="p-8 text-gray-800">
                    <div className="text-center mb-6">
                      <FaFilePdf className="text-4xl text-red-600 mx-auto mb-2" />
                      <h4 className="text-lg font-semibold">Resume Preview</h4>
                      <p className="text-sm text-gray-600">The resume is available as a downloadable file</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h5 className="font-semibold mb-2">File Information:</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• File Type: Text/Markdown document</li>
                        <li>• File Name: resume.pdf</li>
                        <li>• Status: Ready for download</li>
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-[600px] bg-gray-900 rounded-lg">
                  <div className="text-center p-8">
                    <FaFileAlt className="text-6xl text-gray-600 mx-auto mb-4" />
                    <h4 className="text-xl font-semibold text-white mb-2">Preview Not Available</h4>
                    <p className="text-gray-400 mb-6">
                      The resume file couldn't be previewed. This might be because the file is not a valid PDF or your browser doesn't support the preview.
                    </p>
                    <div className="flex space-x-4 justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleDownload}
                        className="bg-gradient-to-r from-accent-turquoise to-accent-electric text-black px-6 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                      >
                        <FaDownload size={16} />
                        <span>Download Resume</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleOpenInNewTab}
                        className="bg-gray-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-600 transition-all duration-200 flex items-center space-x-2"
                      >
                        <FaExternalLinkAlt size={16} />
                        <span>Open in New Tab</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}
              
              {fileType === 'pdf' && !pdfError && !isLoading && (
                <div className="text-center mt-4">
                  <p className="text-gray-400 text-sm">
                    Having trouble viewing? Try downloading or opening in a new tab.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;