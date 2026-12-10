import React from "react";
import "./Product.css";

const Product = () => {
  return (
    <div className="product-view">
      <div className="product-card-frame">
        {/* Left Side: Product Showcase */}
        <section className="product-showcase">
          <header className="showcase-meta">
            <span className="designer-tag">
              Designed by <strong>Thomas Jonas</strong>
            </span>
            <div className="rating-badge">
              <span className="star-icon">★</span>
              <span className="rating-val">4.5</span>
              <span className="rating-count">(89 reviews)</span>
            </div>
          </header>

          {/* Color Switch Dots */}
          <div className="variant-dots">
            <span className="dot dot-ochre" />
            <span className="dot dot-brown is-active" />
            <span className="dot dot-dark" />
            <span className="dot dot-gray" />
          </div>

          {/* Carousel Arrows & Hero Product Image */}
          <div className="image-stage">
            <button
              type="button"
              className="carousel-arrow arrow-left"
              aria-label="Previous image"
            >
              ←
            </button>

            <img
              src="/m1.png"
              alt="Madrina Wooden Armchair"
              className="showcase-img"
            />

            <button
              type="button"
              className="carousel-arrow arrow-right"
              aria-label="Next image"
            >
              →
            </button>
          </div>
        </section>

        {/* Right Side: Product Details & Purchase Form */}
        <section className="product-details-pane">
          <div className="details-header">
            <h1 className="product-heading">
              Greeny wooden<br />arm chair
            </h1>
            <span className="item-code">Item code: 589010</span>
          </div>

          <div className="section-block">
            <h2 className="block-title">DESCRIPTION</h2>
            <p className="block-description">
              Accent Chair Living Room Armchair Tub Side Chair Sofa Lounge Soft
              Velvet Upholstered Back for Dining Room/Cafe Home Furniture.
            </p>
          </div>

          <div className="price-box">
            <span className="block-title price-label">PRICE</span>
            <div className="price-wrap">
              <span className="current-price">$399</span>
              <span className="original-price">$485</span>
            </div>
          </div>

          <div className="controls-stack">
            {/* Color Select */}
            <div className="control-group">
              <label className="block-title">COLOR</label>
              <div className="select-field">
                <span>GREEN</span>
                <span className="dropdown-chevron">▾</span>
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="control-group">
              <label className="block-title">QUANTITY</label>
              <div className="action-row">
                <div className="select-field qty-field">
                  <span>02</span>
                  <span className="dropdown-chevron">▾</span>
                </div>
                <button type="button" className="btn-add-cart">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Tabs */}
          <nav className="tab-links">
            <span className="tab-item is-active">DETAILS</span>
            <span className="tab-item">DELIVERY</span>
            <span className="tab-item">RETURN</span>
          </nav>
        </section>
      </div>
    </div>
  );
};

export default Product;
