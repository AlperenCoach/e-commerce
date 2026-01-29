import React from 'react';
import SliderComponent from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Products-slider.css';

const ProductsSlider = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    };

    const products = [
        { id: 1, image: '/images/products-slider1.png', title: 'UFC Spor Kapşonlu Black', description: 'Products Slider 1' , price: '$100' , discount: '10%' },
        { id: 2, image: '/images/products-slider2.png', title: 'UFC Spor Kapşonlu White', description: 'Products Slider 2' , price: '$100' , discount: '10%' },
        { id: 3, image: '/images/products-slider3.png', title: 'UFC Hoodie Midnight Blue', description: 'Products Slider 3' , price: '$100' , discount: '10%' },
        { id: 4, image: '/images/products-slider4.png', title: 'UFC BJJ Gi Blue', description: 'Products Slider 4' , price: '$100' , discount: '10%' },
        { id: 5, image: '/images/products-slider5.png', title: 'UFC Short Black-Red', description: 'Products Slider 5' , price: '$100' , discount: '10%' },
        { id: 6, image: '/images/products-slider6.png', title: 'UFC Cap Black', description: 'Products Slider 6' , price: '$100' , discount: '10%' },
    ];

    return (
        <div className="products-slider-container">
            <SliderComponent {...settings}>
                {products.map((product) => (
                    <div key={product.id} className="products-slider-item">
                        <div className="product-image-wrapper">
                            <img src={product.image} alt={product.title} />
                            <div className="discount-badge">{product.discount}</div>
                        </div>
                        <h3>{product.title}</h3>
                        <div className="product-price">
                            <span className="price">{product.price}</span>
                        </div>
                    </div>
                ))}
            </SliderComponent>
        </div>
    );
}

export default ProductsSlider;