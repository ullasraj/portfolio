"use client";

import React from 'react';
import Section from './Section';
import styles from './Contact.module.css';
import { portfolioData } from '../data/portfolio';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const { personal } = portfolioData;

  return (
    <Section id="contact" className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Get In <span className="gradient-text">Touch</span></h2>
        <p className={styles.subtitle}>
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className={styles.grid}>
           <div className={`${styles.card} glass-panel`}>
              <Mail className={styles.icon} size={32} />
              <h3>Email Me</h3>
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
           </div>
           
           <div className={`${styles.card} glass-panel`}>
              <Phone className={styles.icon} size={32} />
              <h3>Call Me</h3>
              <a href={`tel:${personal.phone}`}>{personal.phone}</a>
           </div>
           
           <div className={`${styles.card} glass-panel`}>
              <MapPin className={styles.icon} size={32} />
              <h3>Location</h3>
              <p>{personal.location}</p>
           </div>
        </div>
        
        <footer className={styles.footer}>
          <div className={styles.socials}>
             <a href={personal.social.linkedin} className={styles.socialLink} target="_blank" rel="noreferrer">
                <Linkedin />
             </a>
             <a href={personal.social.github} className={styles.socialLink} target="_blank" rel="noreferrer">
                <Github />
             </a>
          </div>
          <p>© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
        </footer>
      </div>
    </Section>
  );
};

export default Contact;
