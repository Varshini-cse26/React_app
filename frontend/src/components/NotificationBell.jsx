import React, { useEffect, useState } from "react";
import "../styles/NotificationBell.css";

function NotificationBell({ role }) {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(data.filter(n => n.role === role));
  }, [role]);

  const unread = notifications.filter(n => !n.read).length;

  const markRead = () => {
    const all = JSON.parse(localStorage.getItem("notifications")) || [];
    const updated = all.map(n =>
      n.role === role ? { ...n, read: true } : n
    );
    localStorage.setItem("notifications", JSON.stringify(updated));
    setNotifications(updated.filter(n => n.role === role));
  };

  return (
    <div className="bell-container">
      <span
        className={`bell ${unread > 0 ? "ring" : ""}`}
        onClick={() => {
          setOpen(!open);
          markRead();
        }}
      >
        🔔 {unread > 0 && <span className="badge">{unread}</span>}
      </span>

      {open && (
        <div className="notification-box">
          {notifications.length === 0
            ? "No notifications"
            : notifications.map(n => (
                <div key={n.id} className="notification-item">
                  {n.message}
                </div>
              ))}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
