import React from "react";
import "./EmptyState.css";
import HomePageImg from "./homePageImg.png";
import Vector from "./Vector.png";

// Empty state component with images
const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="illustration-container">
        <img
          src={HomePageImg}
          alt="Team collaborating with notebooks and pencils"
          className="illustration-image"
        />
      </div>

      <h1 className="empty-title">Pocket Notes</h1>
      <p className="empty-description">
        Send and receive messages without keeping your phone online.
      </p>
      <p className="empty-description">
        Use Pocket Notes on up to 4 linked devices and 1 mobile phone
      </p>

      <div className="encryption-info">
        <img src={Vector} alt="Lock icon" className="lock-icon" />
        <span>end-to-end encrypted</span>
      </div>
    </div>
  );
};

export default EmptyState;