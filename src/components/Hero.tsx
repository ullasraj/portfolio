"use client";

import React from 'react';
import styles from './Hero.module.css';
import { portfolioData } from '../data/portfolio';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const { personal } = portfolioData;

  return (
    <section className={styles.hero} id="about">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={`${styles.greeting} animate-fade-in`}>Hello, I'm</span>
          <h1 className={`${styles.name} gradient-text animate-fade-in`}>
            {personal.name.toUpperCase()}
          </h1>
          <h2 className={`${styles.title} animate-fade-in`}>
            {personal.title}
          </h2>
          <p className={`${styles.subtitle} animate-fade-in`}>
            {personal.subtitle}
          </p>
          <p className={`${styles.summary} animate-fade-in`}>
            {personal.summary}
          </p>
          
          <div className={`${styles.actions} animate-fade-in`}>
            <a href="#contact" className={styles.primaryBtn}>
              Hire Me <ArrowRight size={18} />
            </a>
            <a href="/resume.pdf" className={styles.secondaryBtn} download>
              Resume <Download size={18} />
            </a>
          </div>

          <div className={`${styles.socials} animate-fade-in`}>
             <a href={`mailto:${personal.email}`} className={styles.socialLink}>
               <Mail size={24} />
             </a>
             <a href={personal.social.linkedin} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
               <Linkedin size={24} />
             </a>
             <a href={personal.social.github} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
               <Github size={24} />
             </a>
          </div>
          
          <div className={`${styles.stats} animate-fade-in glass-panel`}>
             {personal.stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                   <span className={styles.statValue}>{stat.value}</span>
                   <span className={styles.statLabel}>{stat.label}</span>
                </div>
             ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
