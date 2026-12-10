import React from "react";
import "./NotFound.css";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span className="not-found-code">404</span>
        <h1>Page Not Found</h1>

        <p>
          The page you’re looking for may have moved or no longer exists.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-home">
            Back to Home
          </Link>

          <Link to={-1} className="not-found-back">
            Go Back
          </Link>
        </div>
      </div>

      <div className="not-found-decoration" aria-hidden="true">
        <span className="decoration-circle decoration-circle-one" />
        <span className="decoration-circle decoration-circle-two" />
        <span className="decoration-line" />
      </div>
    </main>
  );
};

export default NotFound;
