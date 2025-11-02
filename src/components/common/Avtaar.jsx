import React from "react";
import { getInitials } from "../../utils/helpers";
import "./Avtaar.css";
const Avatar = ({ name, color, size = "default" }) => {
  return (
    <div className={`avatar avatar-${size}`} style={{ backgroundColor: color }}>
      {getInitials(name)}
    </div>
  );
};

export default Avatar;