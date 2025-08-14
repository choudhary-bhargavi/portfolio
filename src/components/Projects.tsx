import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiDatabase, FiTrendingUp } from 'react-icons/fi';
import { SiPython, SiTensorflow, SiJavascript, SiReact } from 'react-icons/si';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Leukemia Cell Classification',
      description: 'Advanced machine learning model for medical diagnosis using computer vision and deep learning techniques.',
      longDescription: 'Benchmarked SMOTE-NC, GANs, and Bi-Space 2D clustering on CNN & DBN architectures. Achieved exceptional 99% accuracy with SMOTE-NC + CNN combination.',
      technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'Pandas'],
      highlights: ['99% Accuracy', 'Medical AI', 'Deep Learning'],
      icon: FiTrendingUp,
      gradient: 'from-red-400 to-pink-500',
      github: 'https://github.com/choudhary-bhargavi',
    },
    {
      title: 'Life Cycle Energy Analysis App',
      description: 'Interactive web application for visualizing and analyzing total energy consumption lifecycle.',
      longDescription: 'Built comprehensive energy analysis tool with interactive charts and data visualization. Enables users to track and optimize energy consumption patterns.',
      technologies: ['JavaScript', 'HTML/CSS', 'Chart.js', 'D3.js'],
      highlights: ['Data Visualization', 'Interactive Charts', 'Sustainability'],
      icon: FiDatabase,
      gradient: 'from-green-400 to-blue-500',
      github: 'https://github.com/choudhary-bhargavi',
      live: 'https://energy-analysis-app.netlify.app',
    },
    {
      title: 'AI Text-to-Audio Synthesis',
      description: 'Transformer-based model for high-quality text-to-audio and audio-to-video synthesis.',
      longDescription: 'Fine-tuned advanced transformer architectures to generate high-quality audio from text inputs. Integrated with video synthesis pipeline for comprehensive media generation.',
      technologies: ['Python', 'PyTorch', 'Transformers', 'CUDA', 'Docker'],
      highlights: ['15% Quality Improvement', 'Transformer Models', 'Media Generation'],
      icon: FiCode,
      gradient: 'from-purple-400 to-indigo-500',
      github: 'https://github.com/choudhary-bhargavi',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const getTechIcon = (tech: string) => {
    const iconMap: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
      Python: SiPython,
      TensorFlow: SiTensorflow,
      JavaScript: SiJavascript,
      React: SiReact,
    };
    return iconMap[tech] || FiCode;
  };

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
            Innovative solutions combining AI, machine learning, and web development
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 hover:border-accent/30">
                {/* Project icon with gradient */}
                <div className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="text-white" size={28} />
                </div>

                {/* Project title */}
                <h3 className="font-orbitron text-xl font-semibold text-gray-800 dark:text-white mb-4 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Project description */}
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => {
                    const Icon = getTechIcon(tech);
                    return (
                      <div
                        key={tech}
                        className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg"
                      >
                        <Icon size={14} className="text-gray-600 dark:text-gray-400" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">{tech}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Action buttons */}
                <div className="flex space-x-4 mt-auto">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-gray-800 dark:bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300 flex-1 justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiGithub size={16} />
                    <span className="text-sm">GitHub</span>
                  </motion.a>
                  {project.live && (
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-accent text-primary px-4 py-2 rounded-lg hover:bg-accent/80 transition-colors duration-300 flex-1 justify-center"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FiExternalLink size={16} />
                      <span className="text-sm">Live Demo</span>
                    </motion.a>
                  )}
                </div>

                {/* Hover overlay with detailed description */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/95 to-blue-500/95 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-8">
                  <div className="text-white text-center">
                    <h4 className="font-orbitron font-semibold mb-4">{project.title}</h4>
                    <p className="text-sm leading-relaxed">{project.longDescription}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Projects Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://github.com/choudhary-bhargavi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-accent hover:bg-accent/80 text-primary font-semibold px-8 py-4 rounded-full transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 255, 255, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            <FiGithub />
            <span>View All Projects</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;