function getPriority(type) {
  if (type === "Placement") return 1;
  if (type === "Result") return 2;
  if (type === "Event") return 3;
  return 4;
}

function sortNotifications(notifications) {
  return notifications.sort((a, b) => {
    return getPriority(a.type) - getPriority(b.type);
  });
}

module.exports = { sortNotifications };