"use client";

import React from 'react';
import Section from './Section';
import styles from './Experience.module.css';
import { portfolioData } from '../data/portfolio';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <Section id="experience">
      <h2 className={styles.sectionTitle}>Work <span className="gradient-text">Experience</span></h2>

      <div className={styles.timeline}>
        {experience.map((job, index) => (
          <div 
            key={index} 
            className={`${styles.item} animate-slide-up`}
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <div className={styles.marker}>
              <div className={styles.iconWrapper}>
                <Briefcase size={20} className={styles.icon} />
              </div>
              <div className={styles.line}></div>
            </div>
            
            <div className={`${styles.content} glass-panel`}>
               <span className={styles.period}>{job.period}</span>
               <h3 className={styles.role}>{job.role}</h3>
               <h4 className={styles.company}>{job.company}</h4>
               <p className={styles.description}>{job.description}</p>
               
               <ul className={styles.achievements}>
                 {job.achievements.map((achievement, i) => (
                   <li key={i}>{achievement}</li>
                 ))}
               </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
