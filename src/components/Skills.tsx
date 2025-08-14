import React from 'react';
import { motion } from 'framer-motion';
import { 
  SiPython, SiTypescript, SiJavascript, SiCplusplus, SiHtml5, SiCss3,
  SiTensorflow, SiScikitlearn, SiPandas, SiNumpy,
  SiNodedotjs, SiExpress, SiReact, SiDocker, SiGit
} from 'react-icons/si';
import { DiVisualstudio } from "react-icons/di";
import { FiDatabase, FiServer } from 'react-icons/fi';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', icon: SiPython, level: 95, color: '#3776AB' },
        { name: 'TypeScript', icon: SiTypescript, level: 90, color: '#3178C6' },
        { name: 'JavaScript', icon: SiJavascript, level: 88, color: '#F7DF1E' },
        { name: 'C++', icon: SiCplusplus, level: 85, color: '#00599C' },
        { name: 'SQL', icon: FiDatabase, level: 80, color: '#336791' },
        { name: 'HTML/CSS', icon: SiHtml5, level: 92, color: '#E34F26' },
      ]
    },
    {
      title: 'AI/ML & Data Science',
      skills: [
        { name: 'TensorFlow', icon: SiTensorflow, level: 90, color: '#FF6F00' },
        { name: 'Scikit-learn', icon: SiScikitlearn, level: 88, color: '#F7931E' },
        { name: 'Pandas', icon: SiPandas, level: 92, color: '#150458' },
        { name: 'NumPy', icon: SiNumpy, level: 90, color: '#013243' },
      ]
    },
    {
      title: 'Backend & Web',
      skills: [
        { name: 'Node.js', icon: SiNodedotjs, level: 88, color: '#339933' },
        { name: 'Express.js', icon: SiExpress, level: 85, color: '#000000' },
        { name: 'React', icon: SiReact, level: 92, color: '#61DAFB' },
        { name: 'REST APIs', icon: FiServer, level: 87, color: '#FF6B6B' },
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', icon: SiGit, level: 90, color: '#F05032' },
        { name: 'Docker', icon: SiDocker, level: 75, color: '#2496ED' },
        { name: 'VS Code', icon: DiVisualstudio, level: 95, color: '#007ACC' },
      ]
    }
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="font-orbitron text-xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    variants={skillVariants}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="p-2 rounded-lg transition-all duration-300 group-hover:scale-110"
                          style={{ backgroundColor: `${skill.color}20` }}
                        >
                          <skill.icon 
                            size={20} 
                            style={{ color: skill.color }}
                          />
                        </div>
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-accent font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-blue-500"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1,
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          ease: 'easeOut'
                        }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating skill badges */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center"
              style={{
                left: `${10 + (i * 12)}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="w-8 h-8 bg-accent/20 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;