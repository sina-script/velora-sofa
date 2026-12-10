import React from "react";
import "./Home.css";
import products from "./../public/data/products"

console.log(products);


const Home = () => {
  return (
    <main className="home-container">
      {/* Hero Section */}
      <section className="compact-hero">
        <h1 className="hero-title">
          Simplicity, <em>Warmth</em> & Detail.
        </h1>
        <p className="hero-subtitle">
          Thoughtful objects designed to bring calm and tactile elegance into your everyday space.
        </p>

        {/* Filter Buttons (Static) */}
        <div className="filter-bar">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Ceramics</button>
          <button className="filter-btn">Living</button>
          <button className="filter-btn">Decor</button>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="products-container">
        <div className="products-grid">
          {/* Product 1 */}
          <div className="product-card">
            <div className="product-image-box">
              <span className="product-tag brown">Bestseller</span>
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Decor</span>
              <h3 className="product-name">Minimalist Ceramic Vase</h3>
              <div className="product-footer">
                <span className="product-price">$78.00</span>
                <a href="#product-1" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product 2 */}
          <div className="product-card">
            <div className="product-image-box">
              <span className="product-tag gray">New Arrival</span>
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Ceramics</span>
              <h3 className="product-name">Handcrafted Earth Pot</h3>
              <div className="product-footer">
                <span className="product-price">$94.00</span>
                <a href="#product-2" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product 3 */}
          <div className="product-card">
            <div className="product-image-box">
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Living</span>
              <h3 className="product-name">Smoked Amber Candleholder</h3>
              <div className="product-footer">
                <span className="product-price">$52.00</span>
                <a href="#product-3" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product 4 */}
          <div className="product-card">
            <div className="product-image-box">
              <span className="product-tag brown">Limited</span>
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Tableware</span>
              <h3 className="product-name">Sculptural Serving Tray</h3>
              <div className="product-footer">
                <span className="product-price">$115.00</span>
                <a href="#product-4" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product 5 */}
          <div className="product-card">
            <div className="product-image-box">
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Living</span>
              <h3 className="product-name">Nordic Linen Throw</h3>
              <div className="product-footer">
                <span className="product-price">$130.00</span>
                <a href="#product-5" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>

          {/* Product 6 */}
          <div className="product-card">
            <div className="product-image-box">
              <span className="product-tag gray">Popular</span>
              <div className="art-silhouette" />
              <button className="quick-add-btn" aria-label="Add to cart">
                + Add to Bag
              </button>
            </div>
            <div className="product-details">
              <span className="product-category">Ceramics</span>
              <h3 className="product-name">Terracotta Flower Vessel</h3>
              <div className="product-footer">
                <span className="product-price">$65.00</span>
                <a href="#product-6" className="view-link">
                  View ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
