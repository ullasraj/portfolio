"use client";

import React from 'react';
import Section from './Section';
import styles from './Skills.module.css';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;
  
  // Format keys for display (e.g., "ai" -> "AI & ML")
  const formatCategory = (key: string) => {
    const map: Record<string, string> = {
      backend: 'Backend',
      frontend: 'Frontend',
      database: 'Database',
      cloud: 'Cloud & DevOps',
      ai: 'AI & ML Tools'
    };
    return map[key] || key;
  };

  return (
    <Section id="skills">
       <h2 className={styles.sectionTitle}>Technical <span className="gradient-text">Skills</span></h2>
       
       <div className={styles.grid}>
          {Object.entries(skills).map(([category, items], index) => (
            <div 
              key={category} 
              className={`${styles.card} glass-panel animate-slide-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <h3 className={styles.cardTitle}>{formatCategory(category)}</h3>
              <div className={styles.tagContainer}>
                {items.map((skill) => (
                  <span key={skill} className={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
       </div>
    </Section>
  );
};

export default Skills;
