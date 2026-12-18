import React, { useEffect } from "react";
import "./Home.css";
import ProductCard from "../../components/common/ProductCard/ProductCard";
import { products } from "../../data/products";
import { useSearchParams } from "react-router";

const Home = () => {


  return (
    <main className="home-container">
      <section className="compact-hero">
        <h1 className="hero-title">
          Simplicity, <em>Warmth</em> & Detail.
        </h1>
        <p className="hero-subtitle">
          Thoughtful objects designed to bring calm and tactile elegance into
          your everyday space.
        </p>

        <div className="filter-bar">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Ceramics</button>
          <button className="filter-btn">Living</button>
          <button className="filter-btn">Decor</button>
        </div>
      </section>

      <section className="products-container">
        <div className="products-grid">
          {products.map((product) => {
            return <ProductCard key={product.id} {...product} />;
          })}
        </div>
      </section>
    </main>
  );
};

export default Home;
