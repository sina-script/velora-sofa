import React, { useEffect, useState } from "react";
import "./Product.css";
import { useNavigate, useParams } from "react-router";
import { products } from "../../data/products";

const Product = () => {
  const { productId } = useParams();
  const [mainProduct, setMainProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const foundProduct = products.find(
      (product) => product.id == productId
    );

    if (!foundProduct) {
      navigate("/*");
      return;
    }

    setMainProduct(foundProduct);
  }, [productId, navigate]);

  if (!mainProduct) {
    return null;
  }

  return (
    <main className="pdp-page">
      <article className="pdp-card">
        <div className="pdp-image-frame">
          <img
            className="pdp-product-image"
            src={mainProduct.image}
            alt={mainProduct.title}
          />
        </div>

        <div className="pdp-product-info">
          <span className="pdp-category">{mainProduct.category}</span>

          <h1 className="pdp-product-title">{mainProduct.title}</h1>

          <p className="pdp-product-price">{mainProduct.price}</p>

          <p className="pdp-product-description">
            A beautifully crafted product designed for everyday comfort.
            Made with carefully selected materials, it brings timeless style
            and a warm, welcoming feel to your space. Thoughtfully designed
            to be both practical and beautiful.
          </p>
        </div>
      </article>
    </main>
  );
};

export default Product;
