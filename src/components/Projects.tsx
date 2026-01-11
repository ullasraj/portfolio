"use client";

import React from 'react';
import Section from './Section';
import styles from './Projects.module.css';
import { portfolioData } from '../data/portfolio';
import { Code, ExternalLink } from 'lucide-react';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <Section id="projects">
      <h2 className={styles.sectionTitle}>Featured <span className="gradient-text">Projects</span></h2>
      
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div 
            key={index} 
            className={`${styles.card} glass-panel animate-slide-up`}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconBox}>
                <Code size={24} />
              </div>
              <div className={styles.links}>
                 {/* Placeholder for project links if they existed in data, keeping UI for potential future use */}
                 {/* <a href="#" className={styles.link}><ExternalLink size={20} /></a> */}
              </div>
            </div>
            
            <h3 className={styles.projectTitle}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>
            
            <div className={styles.techStack}>
              {project.techStack.map((tech) => (
                <span key={tech} className={styles.tech}>{tech}</span>
              ))}
            </div>

            <ul className={styles.features}>
              {project.features.slice(0, 3).map((feature, i) => (
                 <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
