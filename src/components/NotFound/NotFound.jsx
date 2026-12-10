import React from "react";
import { Link, useNavigate } from "react-router";
import styles from "./NotFound.module.css";

function NotFound() {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/home", {
      replace: true,
    });
  };

  const backRoute=()=>{
    navigate(-1)
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.glitchWrapper}>
          <h1 className={styles.errorCode}>404</h1>
        </div>
        <div className={styles.textGroup}>
          <h2>گمش کردی؟</h2>
          <p>به نظر می‌رسد راهت را گم کرده‌ای یا این صفحه دیگر وجود ندارد.</p>
        </div>

        <div className={styles.buttonGroup}>
          <button onClick={backRoute} className={styles.backButton}>
            بازگشت به عقب
          </button>

          <button className={styles.homeButton} onClick={goToHome}>
            بازگشت به خانه
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
