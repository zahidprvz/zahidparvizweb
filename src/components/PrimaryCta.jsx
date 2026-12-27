import React from 'react';
import { FiDownload, FiLinkedin } from 'react-icons/fi';
import { profile } from '../data/content';

// Shows a resume download once profile.resume is set; until then links to LinkedIn.
const PrimaryCta = ({ className = '', onClick }) =>
  profile.resume ? (
    <a href={profile.resume} download="Zahid_Parviz_Resume.pdf" className={className} onClick={onClick}>
      <FiDownload /> Resume
    </a>
  ) : (
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      <FiLinkedin /> LinkedIn
    </a>
  );

export default PrimaryCta;
