import React, { useState } from "react";
import "./Home.css";


const sampleProducts = [
  {
    id: 1,
    title: "Minimalist Ceramic Vase",
    category: "Decor",
    price: "$78.00",
    tag: "Bestseller",
    badgeColor: "brown",
  },
  {
    id: 2,
    title: "Handcrafted Earth Pot",
    category: "Ceramics",
    price: "$94.00",
    tag: "New Arrival",
    badgeColor: "gray",
  },
  {
    id: 3,
    title: "Smoked Amber Candleholder",
    category: "Living",
    price: "$52.00",
    tag: null,
  },
  {
    id: 4,
    title: "Sculptural Serving Tray",
    category: "Tableware",
    price: "$115.00",
    tag: "Limited",
    badgeColor: "brown",
  },
  {
    id: 5,
    title: "Nordic Linen Throw",
    category: "Living",
    price: "$130.00",
    tag: null,
  },
  {
    id: 6,
    title: "Terracotta Flower Vessel",
    category: "Ceramics",
    price: "$65.00",
    tag: "Popular",
    badgeColor: "gray",
  },
];

const Home = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Ceramics", "Living", "Decor"];

  return (
    <main className="home-container">
      <section className="compact-hero">
        <h1 className="hero-title">
          Simplicity, <em>Warmth</em> & Detail.
        </h1>
        <p className="hero-subtitle">
          Thoughtful objects designed to bring calm and tactile elegance into your everyday space.
        </p>


        <div className="filter-bar">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section className="products-container">
        <div className="products-grid">
          {sampleProducts.map((product) => (
            <div key={product.id} className="product-card">

              <div className="product-image-box">
                {product.tag && (
                  <span className={`product-tag ${product.badgeColor}`}>
                    {product.tag}
                  </span>
                )}

                <div className="art-silhouette" />
                <button className="quick-add-btn" aria-label="Add to cart">
                  + Add to Bag
                </button>
              </div>


              <div className="product-details">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.title}</h3>
                <div className="product-footer">
                  <span className="product-price">{product.price}</span>
                  <a href={`#product-${product.id}`} className="view-link">
                    View ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
