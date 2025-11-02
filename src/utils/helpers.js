// Generate initials from group name
export const getInitials = (name) => {
  const words = name.trim().split(" ");
  if (words.length == 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[1][0]).toUpperCase();
};

// Format timestamp to readable date/time
export const formDateTime = (timestamp) => {
  const date = new Date(timestamp);
  const options = {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };
  return date.toLocaleDateString("en-US", options);
};

// Validate group name
export const validateGroupName = (name, existingGroups) => {
  if (name.trim().length < 2) {
    return "Group name must be at least 2 characters long";
  }

  if (
    existingGroups.some(
      (group) => group.name.toLowerCase() == name.trim().toLowerCase()
    )
  ) {
    return "A group with this name already exists";
  }
  //Returning null signals “no validation error.”
  return null;
};