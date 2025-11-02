import React from "react";
import Avatar from "../common/Avtaar";
import "./GroupList.css";

const GroupList = ({ groups, selectedGroup, onGroupSelect }) => {
  return (
    <div className="group-list">
      {groups.map((group) => (
        <div
          key={group.id}
          onClick={() => onGroupSelect(group)}
          className={`group-item ${
            selectedGroup?.id == group.id ? "selected" : ""
          }`}
        >
          <Avatar name={group.name} color={group.color} />
          <div className="group-name">{group.name}</div>
        </div>
      ))}
    </div>
  );
};

export default GroupList;