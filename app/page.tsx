'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Scroll reveal animation
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container container">
          <div className="logo">
            <Image src="/images/Kasbah White Logo.png" alt="Logo" width={200} height={60} />
          </div>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a href="#about" onClick={() => scrollToSection('about')}>About</a></li>
            <li><a href="#menu" onClick={() => scrollToSection('menu')}>Menu</a></li>
            <li><a href="#gallery" onClick={() => scrollToSection('gallery')}>Gallery</a></li>
            <li><a href="#reviews" onClick={() => scrollToSection('reviews')}>Reviews</a></li>
            <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
          
          <div className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <Image 
          src="/images/Upper Gallery/J.png" 
          alt="Kasbah Restaurant" 
          fill
          priority
          className="hero-image"
          style={{ objectFit: 'cover' }}
        />
        <div className="hero-content container">
          <h1 className="hero-title animate-fadeInUp">Welcome to Kasbah</h1>
          <p className="hero-subtitle animate-fadeInUp delay-1">
            Where Every Meal is a Celebration
          </p>
          <p className="hero-description animate-fadeInUp delay-2">
            Experience premium casual dining with exceptional coffee, exquisite desserts,<br />
            and a welcoming atmosphere perfect for any occasion.
          </p>
          <div className="hero-cta animate-fadeInUp delay-3">
            <a href="tel:+917004295205" className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Call Now
            </a>
            <a href="https://maps.google.com/?q=4WCG+Q7+Simalbari,+Bihar" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              Get Directions
            </a>
            <button onClick={() => scrollToSection('menu')} className="btn btn-secondary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              View Menu
            </button>
          </div>
        </div>
        <div className="hero-scroll">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Our Story</h2>
            <p>A Journey of Flavors and Hospitality</p>
          </div>
          
          <div className="about-content">
            <div className="about-text reveal">
              <h3>Welcome to Kasbah</h3>
              <p>
                Nestled in the heart of Simalbari, Bihar, Kasbah is more than just a restaurant—it&apos;s a destination
                where culinary excellence meets warm hospitality. We pride ourselves on creating an atmosphere that&apos;s
                both casual and premium, making every guest feel at home.
              </p>
              <p>
                Whether you&apos;re seeking a quiet solo dining experience, a family gathering, or a celebration with friends,
                Kasbah offers the perfect setting. Our commitment to quality is reflected in every cup of coffee we brew,
                every dessert we craft, and every dish we serve.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-number">100+</div>
                  <div className="stat-label">Daily Guests</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Menu Items</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">5★</div>
                  <div className="stat-label">Rating</div>
                </div>
              </div>
            </div>
            <div className="about-image reveal">
              <Image 
                src="/images/Upper Gallery/I.png" 
                alt="Kasbah Interior" 
                width={600}
                height={400}
                style={{ borderRadius: 'var(--radius-lg)', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-choose-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Why Choose Kasbah</h2>
            <p>Experience the Difference</p>
          </div>
          
          <div className="grid grid-3">
            <div className="card reveal delay-1">
              <div className="card-icon">☕</div>
              <h4>Great Coffee</h4>
              <p>Expertly brewed coffee made from premium beans, served to perfection every time.</p>
            </div>
            
            <div className="card reveal delay-2">
              <div className="card-icon">🍰</div>
              <h4>Exquisite Desserts</h4>
              <p>Handcrafted desserts that are as beautiful as they are delicious, a perfect ending to any meal.</p>
            </div>
            
            <div className="card reveal delay-3">
              <div className="card-icon">🍵</div>
              <h4>Premium Tea Selection</h4>
              <p>Curated collection of fine teas from around the world, served with elegance.</p>
            </div>
            
            <div className="card reveal delay-4">
              <div className="card-icon">🍸</div>
              <h4>Craft Cocktails</h4>
              <p>Creative cocktails and premium spirits to complement your dining experience.</p>
            </div>
            
            <div className="card reveal delay-5">
              <div className="card-icon">🌟</div>
              <h4>Solo Dining Friendly</h4>
              <p>Comfortable and welcoming space perfect for those seeking a peaceful solo dining experience.</p>
            </div>
            
            <div className="card reveal delay-6">
              <div className="card-icon">👨‍👩‍👧‍👦</div>
              <h4>Family & Groups Welcome</h4>
              <p>Spacious seating arrangements ideal for families and group gatherings of all sizes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="section menu-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Our Menu</h2>
            <p>Carefully Crafted for Your Pleasure</p>
          </div>
          
          <div className="menu-grid">
            <div className="menu-category reveal">
              <div className="menu-category-header">
                <h3>Coffee & Beverages</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Classic Espresso</h4>
                    <p>Rich and bold espresso shot</p>
                  </div>
                  <div className="menu-item-price">₹120</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Cappuccino</h4>
                    <p>Creamy espresso with steamed milk</p>
                  </div>
                  <div className="menu-item-price">₹150</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Café Latte</h4>
                    <p>Smooth espresso with silky milk</p>
                  </div>
                  <div className="menu-item-price">₹160</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Cold Brew</h4>
                    <p>Smooth, refreshing cold coffee</p>
                  </div>
                  <div className="menu-item-price">₹180</div>
                </div>
              </div>
            </div>

            <div className="menu-category reveal">
              <div className="menu-category-header">
                <h3>Cocktails & Spirits</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Signature Mojito</h4>
                    <p>Fresh mint, lime, and rum</p>
                  </div>
                  <div className="menu-item-price">₹350</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Classic Margarita</h4>
                    <p>Tequila, lime, triple sec</p>
                  </div>
                  <div className="menu-item-price">₹400</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Old Fashioned</h4>
                    <p>Whiskey, bitters, sugar</p>
                  </div>
                  <div className="menu-item-price">₹450</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Kasbah Special</h4>
                    <p>Our secret blend cocktail</p>
                  </div>
                  <div className="menu-item-price">₹500</div>
                </div>
              </div>
            </div>

            <div className="menu-category reveal">
              <div className="menu-category-header">
                <h3>Desserts</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Chocolate Lava Cake</h4>
                    <p>Warm molten chocolate center</p>
                  </div>
                  <div className="menu-item-price">₹220</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Tiramisu</h4>
                    <p>Classic Italian coffee dessert</p>
                  </div>
                  <div className="menu-item-price">₹250</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Crème Brûlée</h4>
                    <p>Vanilla custard with caramelized sugar</p>
                  </div>
                  <div className="menu-item-price">₹280</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Artisan Cheesecake</h4>
                    <p>Creamy with berry compote</p>
                  </div>
                  <div className="menu-item-price">₹300</div>
                </div>
              </div>
            </div>

            <div className="menu-category reveal">
              <div className="menu-category-header">
                <h3>Small Plates</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Bruschetta Trio</h4>
                    <p>Three varieties on toasted bread</p>
                  </div>
                  <div className="menu-item-price">₹280</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Crispy Calamari</h4>
                    <p>Lightly fried with aioli</p>
                  </div>
                  <div className="menu-item-price">₹350</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Cheese Board</h4>
                    <p>Selection of artisan cheeses</p>
                  </div>
                  <div className="menu-item-price">₹450</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Tapas Platter</h4>
                    <p>Assorted Mediterranean bites</p>
                  </div>
                  <div className="menu-item-price">₹550</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section gallery-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Gallery</h2>
            <p>A Visual Journey Through Kasbah</p>
          </div>
        </div>
        
        {/* Upper Gallery - Scrolls Right */}
        <div className="gallery-scroll-container">
          <h3 className="gallery-row-title">Moments</h3>
          <div className="gallery-scroll-row scroll-right">
            <div className="gallery-scroll-track">
              {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'].map((img, index) => (
                <div key={`upper-${index}`} className="gallery-scroll-item">
                  <Image 
                    src={`/images/Upper Gallery/${img}.png`}
                    alt={`Upper Gallery ${img}`}
                    width={400}
                    height={300}
                    className="gallery-scroll-image"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'].map((img, index) => (
                <div key={`upper-dup-${index}`} className="gallery-scroll-item">
                  <Image 
                    src={`/images/Upper Gallery/${img}.png`}
                    alt={`Upper Gallery ${img}`}
                    width={400}
                    height={300}
                    className="gallery-scroll-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Gallery - Scrolls Left */}
        <div className="gallery-scroll-container">
          <h3 className="gallery-row-title">Cuisine</h3>
          <div className="gallery-scroll-row scroll-left">
            <div className="gallery-scroll-track">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'].map((img, index) => (
                <div key={`lower-${index}`} className="gallery-scroll-item">
                  <Image 
                    src={`/images/Lower Gallery/${img}.png`}
                    alt={`Lower Gallery ${img}`}
                    width={400}
                    height={300}
                    className="gallery-scroll-image"
                  />
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'].map((img, index) => (
                <div key={`lower-dup-${index}`} className="gallery-scroll-item">
                  <Image 
                    src={`/images/Lower Gallery/${img}.png`}
                    alt={`Lower Gallery ${img}`}
                    width={400}
                    height={300}
                    className="gallery-scroll-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="section reviews-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Customer Reviews</h2>
            <p>What Our Guests Are Saying</p>
          </div>
          
          <div className="reviews-grid">
            <div className="review-card reveal delay-1">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Priyanshu Ravidas</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Best snooker café in my hometown. No noise. Just clean tables and pure vibe."
              </p>
              <div className="review-date">3 weeks ago</div>
            </div>

            <div className="review-card reveal delay-2">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Faiz Akram Noori</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Awesome 👍 Place for party and celebrations"
              </p>
              <div className="review-date">2 months ago</div>
            </div>

            <div className="review-card reveal delay-3">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Rashid Subhani</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Very good atmosphere, delicious food and beverages, excellent services and have a wonderful party lounge with big parking space"
              </p>
              <div className="review-date">a year ago</div>
            </div>

            <div className="review-card reveal delay-4">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Shamsher Yusuf</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Finally a perfect dine in place with open garden view to eat peacefully and have some delicious tandoor recipes"
              </p>
              <div className="review-date">a year ago</div>
            </div>

            <div className="review-card reveal delay-5">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Shahzada Wasim</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Awesome foods and beverages. Also staffs and people were very nice. Thank you Kasba for such wonderful and delicious foods!!! Hope to visit again with my family and friends !!!!!!!!!!!"
              </p>
              <div className="review-date">a year ago</div>
            </div>

            <div className="review-card reveal delay-6">
              <div className="review-header">
                <div className="review-avatar">
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="review-info">
                  <h4>Shadab Rahman</h4>
                  <div className="review-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">5.0</span>
                  </div>
                </div>
              </div>
              <p className="review-text">
                "Nice ambience, beautiful place to chill for dinner, little expensive but worthy, delicious food."
              </p>
              <div className="review-date">a year ago</div>
            </div>
          </div>

          <div className="google-reviews-link reveal">
            <a 
              href="https://www.google.com/maps/place/KASBAH/@26.120149,87.9273197,15z/data=!4m8!3m7!1s0x39e515001b58a6a7:0x932e5f79d05d8d8a!8m2!3d26.120149!4d87.9273197!9m1!1b1!16s%2Fg%2F11y3g9zr4j" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              View All Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* Customer Experience Section */}
      <section className="section experience-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>The Kasbah Experience</h2>
            <p>More Than Just a Meal</p>
          </div>
          
          <div className="experience-grid">
            <div className="experience-item reveal">
              <svg className="experience-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <h4>Perfect for Solo Dining</h4>
              <p>Enjoy your own company in our comfortable and welcoming space designed for individual diners.</p>
            </div>
            
            <div className="experience-item reveal">
              <svg className="experience-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"></path>
              </svg>
              <h4>Family Friendly</h4>
              <p>Bring the whole family! We provide a kid-friendly environment with options for all ages.</p>
            </div>
            
            <div className="experience-item reveal">
              <svg className="experience-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <h4>Convenient Parking</h4>
              <p>Free parking lot and ample street parking available for your convenience.</p>
            </div>
            
            <div className="experience-item reveal">
              <svg className="experience-icon" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
                <polyline points="17 2 12 7 7 2"></polyline>
              </svg>
              <h4>Dine-in & Takeaway</h4>
              <p>Enjoy our offerings in our cozy restaurant or take them to go—your choice!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Visit Us</h2>
            <p>We&apos;re Ready to Serve You</p>
          </div>
          
          <div className="contact-grid">
            <div className="contact-info reveal">
              <div className="contact-item">
                <svg className="contact-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <div>
                  <h4>Address</h4>
                  <p>Block Office Road, Pawakhali<br />Simalbari, Bihar 855107</p>
                  <p className="plus-code">Plus Code: 4WCG+Q7 Simalbari</p>
                </div>
              </div>
              
              <div className="contact-item">
                <svg className="contact-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <div>
                  <h4>Phone</h4>
                  <p><a href="tel:+917004295205">+91-70042-95205</a></p>
                  <p><a href="tel:+918368665766">+91-83686-65766</a></p>
                </div>
              </div>
              
              <div className="contact-item">
                <svg className="contact-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Open Daily</p>
                  <p>Closes at 11:00 PM</p>
                </div>
              </div>

              <div className="cta-buttons">
                <a href="tel:+917004295205" className="btn btn-primary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  Call Now
                </a>
                <a href="https://maps.google.com/?q=4WCG+Q7+Simalbari,+Bihar" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  Get Directions
                </a>
              </div>
            </div>
            
            <div className="contact-map reveal">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10132.414083007256!2d87.92731973269476!3d26.120149861386835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e515001b58a6a7%3A0x932e5f79d05d8d8a!2sKASBAH!5e0!3m2!1sen!2sin!4v1767945951138!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kasbah Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="logo">Kasbah</h3>
              <p>Premium casual dining in the heart of Simalbari, Bihar.</p>
              <div className="social-links">
                <a href="#" className="btn-icon" aria-label="Facebook">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#" className="btn-icon" aria-label="Instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="btn-icon" aria-label="Twitter">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home" onClick={() => scrollToSection('home')}>Home</a></li>
                <li><a href="#about" onClick={() => scrollToSection('about')}>About Us</a></li>
                <li><a href="#menu" onClick={() => scrollToSection('menu')}>Menu</a></li>
                <li><a href="#gallery" onClick={() => scrollToSection('gallery')}>Gallery</a></li>
                <li><a href="#reviews" onClick={() => scrollToSection('reviews')}>Reviews</a></li>
                <li><a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li>Dine-in</li>
                <li>Takeaway</li>
                <li>Table Service</li>
                <li>Group Bookings</li>
                <li>Solo Dining</li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact Info</h4>
              <ul>
                <li>Block Office Road, Pawakhali</li>
                <li>Simalbari, Bihar 855107</li>
                <li><a href="tel:+917004295205">+91-70042-95205</a></li>
                <li>Open Daily until 11 PM</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 Kasbah. All rights reserved. Crafted with passion in Simalbari, Bihar.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        /* Hero Section Styles */
        .hero-section {
          position: relative;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-image {
          z-index: -1;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--gradient-hero);
          z-index: 0;
        }

        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          color: white;
          padding: 80px var(--spacing-md) var(--spacing-lg);
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero-title {
          margin-bottom: var(--spacing-md);
        }

        .hero-subtitle {
          font-family: var(--font-display);
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: var(--color-accent);
          margin-bottom: var(--spacing-md);
        }

        .hero-description {
          font-size: clamp(1rem, 1.5vw, 1.25rem);
          margin-bottom: var(--spacing-xl);
          line-height: 1.8;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
          padding: 0 var(--spacing-md);
        }

        .hero-description br {
          display: inline;
        }

        .hero-cta {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          animation: float 3s ease-in-out infinite;
          color: white;
          opacity: 0.7;
        }

        /* About Section */
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          align-items: center;
        }

        .about-text h3 {
          color: var(--color-primary);
          margin-bottom: var(--spacing-md);
        }

        .about-text p {
          margin-bottom: var(--spacing-md);
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-lg);
          margin-top: var(--spacing-xl);
        }

        .stat-item {
          text-align: center;
          padding: var(--spacing-md);
          background: var(--gradient-card);
          border-radius: var(--radius-md);
          border: 1px solid var(--color-border);
        }

        .stat-number {
          font-family: var(--font-display);
          font-size: 3rem;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Why Choose Section */
        .why-choose-section {
          background: var(--color-surface-light);
        }

        .why-choose-section .section-title h2 {
          color: var(--color-primary);
          background: none;
          -webkit-text-fill-color: currentColor;
        }

        .why-choose-section .section-title p {
          color: var(--color-text-medium);
        }

        .why-choose-section .section-title::after {
          background: var(--gradient-primary);
        }

        .card-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
        }

        .card h4 {
          color: var(--color-primary);
          margin-bottom: var(--spacing-sm);
        }

        .card p {
          color: var(--color-text-medium);
        }

        /* Menu Section */
        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-xl);
        }

        .menu-category {
          background: var(--gradient-card-dark);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .menu-category-header {
          background: var(--gradient-accent);
          padding: var(--spacing-md);
          text-align: center;
        }

        .menu-category-header h3 {
          color: white;
          font-size: 1.5rem;
        }

        .menu-items {
          padding: var(--spacing-lg);
          background: rgba(255, 255, 255, 0.05);
        }

        .menu-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: var(--spacing-md);
          padding: var(--spacing-md) 0;
          border-bottom: 1px solid var(--color-divider);
        }

        .menu-item:last-child {
          border-bottom: none;
        }

        .menu-item h4 {
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
          color: var(--color-text-primary);
        }

        .menu-item p {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        .menu-item-price {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-accent-bright);
          white-space: nowrap;
        }

        /* Gallery Section */
        .gallery-section {
          background: var(--color-surface-light);
          overflow: hidden;
        }

        .gallery-section .section-title h2 {
          color: var(--color-primary);
          background: none;
          -webkit-text-fill-color: currentColor;
        }

        .gallery-section .section-title p {
          color: var(--color-text-medium);
        }

        .gallery-scroll-container {
          margin: var(--spacing-xl) 0;
          overflow: hidden;
        }

        .gallery-row-title {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-primary);
          text-align: center;
          margin-bottom: var(--spacing-md);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .gallery-scroll-row {
          overflow: hidden;
          position: relative;
          width: 100%;
        }

        .gallery-scroll-track {
          display: flex;
          gap: var(--spacing-md);
          width: max-content;
        }

        .scroll-right .gallery-scroll-track {
          animation: scrollRight 60s linear infinite;
        }

        .scroll-left .gallery-scroll-track {
          animation: scrollLeft 60s linear infinite;
        }

        .gallery-scroll-row:hover .gallery-scroll-track {
          animation-play-state: paused;
        }

        .gallery-scroll-item {
          position: relative;
          width: 400px;
          height: 300px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          flex-shrink: 0;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-base);
        }

        .gallery-scroll-item:hover {
          transform: scale(1.05);
          box-shadow: var(--shadow-lg);
          z-index: 10;
        }

        .gallery-scroll-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }

        .gallery-scroll-item:hover .gallery-scroll-image {
          transform: scale(1.1);
        }

        @keyframes scrollRight {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scrollLeft {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        /* Customer Reviews Section */
        .reviews-section {
          background: var(--color-background);
          position: relative;
          overflow: hidden;
        }

        .reviews-section::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(33, 94, 97, 0.1) 0%, rgba(26, 45, 56, 0.15) 100%);
          z-index: 0;
        }

        .reviews-section .container {
          position: relative;
          z-index: 1;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-2xl);
        }

        .review-card {
          background: var(--color-surface-card);
          border-radius: var(--radius-lg);
          padding: var(--spacing-xl);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          border: 1px solid var(--color-border-light);
          position: relative;
          overflow: hidden;
        }

        .review-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--gradient-accent);
          transform: scaleX(0);
          transition: transform var(--transition-base);
        }

        .review-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-primary-light);
        }

        .review-card:hover::before {
          transform: scaleX(1);
        }

        .review-header {
          display: flex;
          gap: var(--spacing-md);
          align-items: flex-start;
          margin-bottom: var(--spacing-md);
        }

        .review-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .review-avatar svg {
          width: 30px;
          height: 30px;
        }

        .review-info {
          flex: 1;
        }

        .review-info h4 {
          color: var(--color-text-dark);
          margin-bottom: 0.5rem;
          font-size: 1.125rem;
        }

        .review-rating {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
        }

        .stars {
          color: var(--color-accent);
          font-size: 1.125rem;
          letter-spacing: 2px;
        }

        .rating-text {
          font-weight: 600;
          color: var(--color-text-dark);
          font-size: 0.875rem;
        }

        .review-text {
          color: var(--color-text-dark);
          line-height: 1.8;
          margin-bottom: var(--spacing-md);
          font-size: 1rem;
          font-style: italic;
        }

        .review-date {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .google-reviews-link {
          text-align: center;
          margin-top: var(--spacing-2xl);
        }

        .google-reviews-link .btn {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .google-reviews-link .btn svg {
          flex-shrink: 0;
        }

        /* Experience Section */
        .experience-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-xl);
        }

        .experience-item {
          text-align: center;
          padding: var(--spacing-lg);
        }

        .experience-icon {
          color: var(--color-primary);
          margin-bottom: var(--spacing-md);
        }

        .experience-item h4 {
          color: var(--color-text-primary);
          margin-bottom: var(--spacing-sm);
        }

        .experience-item p {
          color: var(--color-text-secondary);
        }

        /* Contact Section */
        .contact-section {
          background: var(--color-surface-light);
        }

        .contact-section .section-title h2 {
          color: var(--color-primary);
          background: none;
          -webkit-text-fill-color: currentColor;
        }

        .contact-section .section-title p {
          color: var(--color-text-medium);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }

        .contact-item {
          display: flex;
          gap: var(--spacing-md);
          align-items: flex-start;
        }

        .contact-icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }

        .contact-item h4 {
          color: var(--color-primary);
          margin-bottom: 0.5rem;
        }

        .contact-item p {
          color: var(--color-text-dark);
        }

        .contact-item a {
          color: var(--color-primary);
          transition: color var(--transition-fast);
          font-weight: 500;
        }

        .contact-item a:hover {
          color: var(--color-primary-dark);
          text-decoration: underline;
        }

        .plus-code {
          font-family: monospace;
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }

        .cta-buttons {
          display: flex;
          gap: var(--spacing-md);
          flex-wrap: wrap;
        }

        /* Footer */
        .footer {
          background: var(--color-background);
          border-top: 1px solid var(--color-border);
          padding: var(--spacing-3xl) 0 var(--spacing-lg);
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-xl);
          margin-bottom: var(--spacing-xl);
        }

        .footer-section h4 {
          color: var(--color-primary);
          margin-bottom: var(--spacing-md);
          font-size: 1.125rem;
        }

        .footer-section p {
          margin-bottom: var(--spacing-md);
        }

        .footer-section ul {
          list-style: none;
        }

        .footer-section ul li {
          margin-bottom: 0.5rem;
        }

        .footer-section ul li a {
          color: var(--color-text-secondary);
          transition: color var(--transition-fast);
        }

        .footer-section ul li a:hover {
          color: var(--color-primary);
        }

        .social-links {
          display: flex;
          gap: var(--spacing-sm);
          margin-top: var(--spacing-md);
        }

        .footer-bottom {
          text-align: center;
          padding-top: var(--spacing-lg);
          border-top: 1px solid var(--color-border);
          color: var(--color-text-muted);
        }

        /* Animation Delays */
        .delay-1 {
          animation-delay: 0.1s;
        }

        .delay-2 {
          animation-delay: 0.2s;
        }

        .delay-3 {
          animation-delay: 0.3s;
        }

        .delay-4 {
          animation-delay: 0.4s;
        }

        .delay-5 {
          animation-delay: 0.5s;
        }

        .delay-6 {
          animation-delay: 0.6s;
        }

        /* Responsive Design */
        
        /* Large Desktop (1920px and above) */
        @media (min-width: 1920px) {
          .container {
            max-width: 1600px;
          }
          
          .gallery-scroll-item {
            width: 500px;
            height: 375px;
          }
        }

        /* Desktop (1025px - 1919px) - Default styles mostly apply */
        @media (max-width: 1440px) {
          .nav-container {
            padding: 1.25rem var(--spacing-md);
          }
        }

        /* Tablet Landscape & Small Desktop (1024px and below) */
        @media (max-width: 1024px) {
          .container {
            padding: 0 var(--spacing-md);
          }

          .menu-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          }

          .gallery-scroll-item {
            width: 350px;
            height: 262px;
          }

          .experience-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* Tablet Portrait (768px and below) */
        @media (max-width: 768px) {
          .about-content,
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .about-stats {
            grid-template-columns: 1fr;
          }

          .hero-description br {
            display: none;
          }

          .hero-content {
            padding: 100px var(--spacing-md) var(--spacing-md);
          }

          .hero-cta {
            flex-direction: column;
            align-items: center;
            gap: var(--spacing-md);
          }

          .hero-cta .btn {
            width: 100%;
            max-width: 350px;
            padding: 1rem 1.5rem;
            font-size: 1rem;
          }

          .cta-buttons {
            flex-direction: column;
            gap: var(--spacing-md);
          }

          .cta-buttons .btn {
            width: 100%;
          }

          .menu-grid {
            grid-template-columns: 1fr;
          }

          .experience-grid {
            grid-template-columns: 1fr;
          }

          .gallery-scroll-item {
            width: 300px;
            height: 225px;
          }

          .gallery-row-title {
            font-size: 1.5rem;
          }

          .reviews-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }

          .review-card {
            padding: var(--spacing-lg);
          }

          .footer-content {
            grid-template-columns: repeat(2, 1fr);
          }

          .hero-section {
            height: auto;
            min-height: 100vh;
          }

          .nav-container {
            padding: 1rem var(--spacing-md);
          }

          .logo {
            font-size: 1.5rem;
          }

          .about-image img {
            width: 100% !important;
            height: auto !important;
          }

          .section {
            padding: var(--spacing-2xl) 0;
          }
        }

        /* Mobile Landscape (640px and below) */
        @media (max-width: 640px) {
          .gallery-scroll-item {
            width: 280px;
            height: 210px;
          }

          .scroll-right .gallery-scroll-track,
          .scroll-left .gallery-scroll-track {
            animation-duration: 45s;
          }

          .card {
            padding: var(--spacing-lg) var(--spacing-md);
          }

          .stat-number {
            font-size: 2.5rem;
          }

          .menu-category-header h3 {
            font-size: 1.25rem;
          }

          .menu-items {
            padding: var(--spacing-md);
          }

          .footer-content {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }
        }

        /* Mobile Portrait (480px and below) */
        @media (max-width: 480px) {
          .container {
            padding: 0 1rem;
          }

          .hero-section {
            min-height: 100vh;
            height: auto;
          }

          .hero-content {
            padding: 90px 1rem var(--spacing-lg);
          }

          .hero-title {
            font-size: 2.25rem;
            line-height: 1.1;
          }

          .hero-subtitle {
            font-size: 1.25rem;
          }

          .hero-description {
            font-size: 0.95rem;
            padding: 0;
          }

          .gallery-scroll-item {
            width: 250px;
            height: 187px;
          }

          .gallery-row-title {
            font-size: 1.25rem;
            margin-bottom: var(--spacing-sm);
          }

          .gallery-scroll-container {
            margin: var(--spacing-md) 0;
          }

          .review-card {
            padding: var(--spacing-md);
          }

          .review-header {
            gap: var(--spacing-sm);
          }

          .btn {
            padding: 1rem 1.5rem;
            font-size: 0.9375rem;
            min-height: 48px;
          }

          .stat-number {
            font-size: 2rem;
          }

          .experience-item {
            padding: var(--spacing-md);
          }

          .experience-icon {
            width: 50px;
            height: 50px;
          }

          .contact-icon {
            width: 30px;
            height: 30px;
          }

          .menu-item {
            flex-direction: column;
            align-items: flex-start;
          }

          .menu-item-price {
            margin-top: 0.25rem;
          }

          .logo {
            font-size: 1.25rem;
          }

          .logo img {
            max-width: 130px;
            max-height: 45px;
          }

          .social-links {
            justify-content: center;
          }

          .section-title h2 {
            font-size: 2rem;
          }

          .section-title p {
            font-size: 0.95rem;
          }

          .card {
            padding: var(--spacing-md);
          }

          .card h4 {
            font-size: 1.125rem;
          }
        }

        /* Small Mobile (375px and below) */
        @media (max-width: 375px) {
          .gallery-scroll-item {
            width: 220px;
            height: 165px;
          }

          .gallery-row-title {
            font-size: 1.125rem;
          }

          h1 {
            font-size: 2rem;
          }

          h2 {
            font-size: 1.75rem;
          }

          .btn {
            padding: 0.75rem 1.25rem;
            font-size: 0.8125rem;
          }

          .card {
            padding: var(--spacing-md);
          }

          .stat-number {
            font-size: 1.75rem;
          }
        }

        /* Extra Small Mobile (320px) */
        @media (max-width: 320px) {
          .gallery-scroll-item {
            width: 200px;
            height: 150px;
          }

          .container {
            padding: 0 1rem;
          }

          .nav-container {
            padding: 0.875rem 1rem;
          }

          .logo {
            font-size: 1.125rem;
          }
        }

        /* Landscape Orientation Specific */
        @media (max-height: 600px) and (orientation: landscape) {
          .hero-section {
            height: auto;
            min-height: 100vh;
            padding: var(--spacing-3xl) 0;
          }

          .hero-content {
            padding-top: 100px;
            padding-bottom: var(--spacing-xl);
          }

          .hero-scroll {
            display: none;
          }
        }

        /* Touch Device Optimizations */
        @media (hover: none) and (pointer: coarse) {
          .btn:hover::before {
            display: none;
          }

          .gallery-scroll-item:hover {
            transform: none;
          }

          .gallery-scroll-item:active {
            transform: scale(0.98);
          }

          .card:hover {
            transform: none;
          }

          .btn:active {
            transform: scale(0.98);
          }
        }

        /* High Resolution Displays */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .gallery-scroll-image {
            image-rendering: -webkit-optimize-contrast;
          }
        }

        /* Reduced Motion Preference */
        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }

          .scroll-right .gallery-scroll-track,
          .scroll-left .gallery-scroll-track {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
