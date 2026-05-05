import React, { useEffect, useState } from "react";

function getPriority(type) {
  if (type === "Placement") return 1;
  if (type === "Result") return 2;
  if (type === "Event") return 3;
  return 4;
}

function App() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const data = [
      { type: "Event", message: "College Fest", isRead: false },
      { type: "Placement", message: "Amazon Hiring", isRead: false },
      { type: "Result", message: "Result Declared", isRead: true },
    ];

    const sorted = data.sort((a, b) => {
      return getPriority(a.type) - getPriority(b.type);
    });

    setNotifications(sorted);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Notifications</h2>

      {notifications.map((n, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
            background: n.isRead ? "#ddd" : "#fff",
          }}
        >
          <h4>{n.type}</h4>
          <p>{n.message}</p>
          <p>{n.isRead ? "Read" : "Unread"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;