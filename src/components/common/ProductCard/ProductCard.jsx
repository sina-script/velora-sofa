import React from "react";
import "./ProductCard.css";
import { Link } from "react-router";

const ProductCard = ({
  id,
  image,
  title,
  category,
  price,
  tag,
}) => {
  const URL = `products/${id}-${title}`;

  return (
    <article className="product-card">
      <div className="product-image-box">
        {tag && <span className="product-tag">{tag}</span>}

        <img
          className="product-image"
          src={image}
          alt={title}
          loading="lazy"
        />

        <Link className="quick-add-btn" to={URL}>
          + Add to Bag
        </Link>
      </div>

      <div className="product-details">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{title}</h3>

        <div className="product-footer">
          <span className="product-price">{price}</span>

          <Link className="view-link" to={URL}>
            View <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
