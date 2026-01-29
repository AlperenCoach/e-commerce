import React from 'react';
import './Swiper.css';

const Swiper = ({ children, className = '' }) => {
  return (
    <div className={`swiper-container ${className}`}>
      <div className="swiper-wrapper">
        {children}
      </div>
    </div>
  );
};

export default Swiper;
