import React, { useState } from "react";
import Modal from "../common/Model.jsx";
import { COLORS } from "../../utils/constants.js";
import { validateGroupName } from "../../utils/helpers.js";
import "./CreateGroupModal.css";

const CreateGroupModal = ({
  isOpen,
  onClose,
  onCreateGroup,
  existingGroups,
}) => {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [error, setError] = useState("");

  const handleCreate = () => {
    const validationError = validateGroupName(groupName, existingGroups);
    if (validationError) {
      setError(validationError);
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName.trim(),
      color: selectedColor,
      createdAt: Date.now(),
    };

    onCreateGroup(newGroup);
    handleClose();
  };

  const handleClose = () => {
    setGroupName("");
    setSelectedColor(COLORS[0]);
    setError("");
    onClose();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleCreate();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create new group">
      <div className="form-group">
        <label className="form-label">Group Name</label>
        <input
          type="text"
          value={groupName}
          onChange={(e) => {
            setGroupName(e.target.value);
            setError("");
          }}
          placeholder="Enter group name"
          className="form-input"
        />
        {error && <p className="error-text">{error}</p>}
      </div>

      <div className="form-group">
        <label className="form-label">Choose colour</label>
        <div className="color-palette">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setSelectedColor(color)}
              className={`color-option ${
                selectedColor === color ? "selected" : ""
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      <div className="modal-actions">
        <button onClick={handleCreate} className="btn-primary" type="button">
          Create
        </button>
      </div>
    </Modal>
  );
};

export default CreateGroupModal;