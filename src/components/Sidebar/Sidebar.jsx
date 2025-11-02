import React from "react";
import GroupList from "./GroupList";
import CreateGroupModal from "./CreateGroupModal";
import "./Sidebar.css";

const Sidebar = ({
  groups,
  selectedGroup,
  onGroupSelect,
  showCreateModal,
  setShowCreateModal,
  onCreateGroup,
  isMobile,
  showNotes,
}) => {
  return (
    <>
      <div
        className={`sidebar ${isMobile && showNotes ? "hidden" : ""} ${
          isMobile ? "mobile" : ""
        }`}
      >
        {/* Header */}
        <div className="sidebar-header">
          <h1 className="sidebar-title">Pocket Notes</h1>
        </div>

        {/* Groups List */}
        <GroupList
          groups={groups}
          selectedGroup={selectedGroup}
          onGroupSelect={onGroupSelect}
        />

        {/* Create Button */}
        <div className="sidebar-footer">
          <button
            onClick={() => setShowCreateModal(true)}
            className="create-button"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Create Group Modal */}
      <CreateGroupModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateGroup={onCreateGroup}
        existingGroups={groups}
      />
    </>
  );
};

export default Sidebar;