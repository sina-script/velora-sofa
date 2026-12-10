import React from "react";
import { Link } from "react-router";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.linksWrapper}>
          <Link to="/home" className={styles.link}>Home</Link>
          <Link to="/products" className={styles.link}>Products</Link>
          <Link to="/articles" className={styles.link}>Articles</Link>
          <Link to="/courses" className={styles.link}>Courses</Link>
          <Link to="/login" className={styles.loginLink}>Login</Link>
          <Link to="/register" className={styles.registerLink}>Register</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
