import React from "react";
import "./ProductCard.css";



const ProductCard = ({
  id,
  image,
  title,
  category,
  price,
  tag,
  badgeColor,
}) => {


  

  return (
    <article className="product-card">
      <div className="product-image-box">
        {tag && <span className="product-tag">{tag}</span>}

        <img className="product-image" src={image} alt={title} loading="lazy" />

        <button className="quick-add-btn" type="button">
          + Add to Bag
        </button>
      </div>

      <div className="product-details">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{title}</h3>

        <div className="product-footer">
          <span className="product-price">{price}</span>
          <button className="view-link" type="button">
            View <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
