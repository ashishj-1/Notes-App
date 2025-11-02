import React from "react";
import Avatar from "../common/Avtaar";
import "./NotesHeader.css";

// Header component for notes area
const NotesHeader = ({ selectedGroup, onBackClick, isMobile }) => {
  return (
    <div className="notes-header">
      {isMobile && (
        <button onClick={onBackClick} className="back-button">
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      )}
      <Avatar name={selectedGroup.name} color={selectedGroup.color} />
      <span className="header-title">{selectedGroup.name}</span>
    </div>
  );
};

export default NotesHeader;