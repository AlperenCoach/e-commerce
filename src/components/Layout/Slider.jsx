import React from 'react';
import SliderComponent from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Slider.css';

const Slider = ({ items = [] }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    fade: true,
    cssEase: 'linear',
    pauseOnHover: true,
    adaptiveHeight: false,
  };


  // Eğer items yoksa, varsayılan görselleri kullan
  const defaultItems = items && items.length > 0 ? items : [
    { id: 1, imageUrl: '/images/slider1.jpg' },
    { id: 2, imageUrl: '/images/slider2.jpg' },
    { id: 3, imageUrl: '/images/slider3.jpg' },
  ];

  if (!defaultItems || defaultItems.length === 0) {
    return <div className="slider-container">No slides available</div>;
  }

  return (
    <div className="slider-container">
      <SliderComponent {...settings}>
        {defaultItems.map((item) => {
          const itemId = item.id || `slide-${Math.random()}`;
          return (
            <div key={itemId} className="slide-item">
              <a href="/products">
                <img src={item.imageUrl} alt={item.title || 'Slide'} />
              </a>
              {item.title && <h3>{item.title}</h3>}
              <div className="category-buttons">
                <button className="category-btn">
                  <span>View all</span>
                </button>
                <button className="category-btn">
                  <span>Apparel</span>
                </button>
                <button className="category-btn">
                  <span>Gear</span>
                </button>
                <button className="category-btn">
                  <span>UFC</span>
                </button>
              </div>
            </div>
          );
        })}
      </SliderComponent>
    </div>
  );
};



export default Slider;
  