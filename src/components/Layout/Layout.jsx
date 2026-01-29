import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Layout.css'
import './Snow.css'
import ProductsSlider from './Products-slider';
import Breadcrumb from '../Breadcrumb/Breadcrumb';


function Layout({ children }) {
  const [isSnowing, setIsSnowing] = useState(false)

  const startSnowing = () => {
    setIsSnowing(true)
    setTimeout(() => {
      setIsSnowing(false)
    }, 5000)
  }

  return (
    <div className="layout">
      {isSnowing && (
        <div className="snow-container">
          {Array.from({ length: 50 }).map((_, index) => (
            <div
              key={index}
              className="snowflake"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            >
              ❄
            </div>
          ))}
        </div>
      )}
      <header className="header">
        <div className="container">
          <div className="logo-container">
          <Link to="/" className="logo">
            <h1>SportZeit</h1>
          </Link>
          </div>
          <nav className="nav">
            <div className="nav-item">
              <div className="nav-item-content"></div>
              <Link id="winter-sale" to="/winter-sale" onClick={startSnowing}>Winter Sale</Link>
              <div className="dropdown-menu">
                <Link to="/winter-sale">Sale Items</Link>
                <Link to="/winter-sale">Clearance</Link>
                <Link to="/winter-sale">Limited Time Offers</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/new">New</Link>
              <div className="dropdown-menu">
                <Link to="/products/new">New Arrivals</Link>
                <Link to="/products/new">Latest Releases</Link>
                <Link to="/products/new">Featured Products</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/men">Men</Link>
              <div className="dropdown-menu">
                <Link to="/products/men">Tops</Link>
                <Link to="/products/men">Bottoms</Link>
                <Link to="/products/men">Accessories</Link>
                <Link to="/products/men">Shoes</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/women">Women</Link>
              <div className="dropdown-menu">
                <Link to="/products/women">Tops</Link>
                <Link to="/products/women">Bottoms</Link>
                <Link to="/products/women">Accessories</Link>
                <Link to="/products/women">Shoes</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/kids">Kids</Link>
              <div className="dropdown-menu">
                <Link to="/products/kids">Boys</Link>
                <Link to="/products/kids">Girls</Link>
                <Link to="/products/kids">Accessories</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/equipment">Equipment</Link>
              <div className="dropdown-menu">
                <Link to="/products/equipment">Training Gear</Link>
                <Link to="/products/equipment">Protective Gear</Link>
                <Link to="/products/equipment">Bags</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/collections">Collections</Link>
              <div className="dropdown-menu">
                <Link to="/products/collections">Signature Series</Link>
                <Link to="/products/collections">Limited Edition</Link>
                <Link to="/products/collections">Classic Collection</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/custom">Custom</Link>
              <div className="dropdown-menu">
                <Link to="/products/custom">Custom Apparel</Link>
                <Link to="/products/custom">Team Orders</Link>
                <Link to="/products/custom">Bulk Orders</Link>
              </div>
            </div>
            <div className="nav-item">
              <Link to="/products/venum-ufc">Venum x UFC</Link>
              <div className="dropdown-menu">
                <Link to="/products/venum-ufc">UFC Apparel</Link>
                <Link to="/products/venum-ufc">UFC Equipment</Link>
                <Link to="/products/venum-ufc">UFC Accessories</Link>
              </div>
            </div>
          </nav>
          <div className="header-icons">
            <button className="icon-btn" aria-label="Ara">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle> 
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
            <div className="profile-dropdown">
              <button className="icon-btn" aria-label="Profil">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </button>
              <div className="dropdown-menu profile-menu">
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </div>
            </div>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </Link>
            <button className="icon-btn" aria-label="Dil">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div className="header-bottom">
        <p className="announcement-bar__message">Free shipping on orders over $100.Heavy packages are not included.</p>
      </div>
      <div className="breadcrumb-wrapper">
        <div className="breadcrumb-container">
          <Breadcrumb />
        </div>
      </div>
      <main className="main">
        <div className="products-container">
          {children}

        </div>
        <div className="homePageSales">
          <h2 className="sb__section__title">Our Sale Picks</h2>
        </div>
        <div className="seeAll1">
          <Link to="/products">See All</Link>
        </div>
        <div className="products-slider">
          <ProductsSlider />
        </div>
      </main>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <h2>SPORTZEIT</h2>
          </div>
          <div className="footer-columns">
            <div className="footer-column">
              <h3 className="footer-title">My Account</h3>
              <ul className="footer-links-list">
                <li><Link to="/">Wholesale / Academy</Link></li>
                <li><Link to="/">REGISTRATION</Link></li>
                <li><Link to="/">TEAM SPORTS</Link></li>
                <li><Link to="/">Registration</Link></li>
                <li><Link to="/">Military-First Responders</Link></li>
                <li><Link to="/">Student Discount</Link></li>
                <li><Link to="/">Affiliate Program</Link></li>
                <li><Link to="/">SportZeit App</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">Help</h3>
              <ul className="footer-links-list">
                <li><Link to="/">Sales Agreements</Link></li>
                <li><Link to="/">Orders</Link></li>
                <li><Link to="/">Payment methods</Link></li>
                <li><Link to="/">Privacy Policy</Link></li>
                <li><Link to="/">Shipping</Link></li>
                <li><Link to="/">Return Policy</Link></li>
                <li><Link to="/">Request a Return</Link></li>
                <li><Link to="/">FAQ</Link></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">Contact Us</h3>
              <div className="footer-contact">
                <p>Need advice? Information?</p>
                <p>Contact us.</p>
                <p>6am to 7pm PST Monday - Friday</p>
                <p>6am to 3pm PST Saturday - Sunday</p>
                <p>B2B Service: wholesale@sportzeit.com</p>
                <p>+1 (888) 200-5032</p>
                <p>contact.us@sportzeit.com</p>
              </div>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">SportZeit newsletter</h3>
              <div className="footer-newsletter">
                <p>Subscribe to the Newsletter to get access to exclusive prizes and promotions with every order on SportZeit's website.</p>
                <div className="newsletter-form">
                  <input type="email" placeholder="My e-mail..." className="newsletter-input" />
                  <button className="newsletter-btn">
                    <span>Subscribe</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="footer-column">
              <h3 className="footer-title">About Us</h3>
              <ul className="footer-links-list">
                <li><Link to="/">Gift Card</Link></li>
                <li><Link to="/">Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
