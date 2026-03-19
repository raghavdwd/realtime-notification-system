import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { useNotifications } from "./hooks/notifications";
import "./App.css";

const formatTime = (date: number) =>
  new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(date));

const App = () => {
  const {
    notifications,
    addNotification,
    clearNotifications,
    requestNotificationPermission,
  } = useNotifications();
  const [isConnected, setIsConnected] = useState(false);
  const socketUrl =
    window.location.port === "5173"
      ? "http://localhost:3000"
      : window.location.origin;

  useEffect(() => {
    const socket = io(socketUrl);

    socket.on("connect", () => {
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("notification", (data) => {
      addNotification(data);
    });

    return () => {
      socket.off("notification");
      socket.disconnect();
    };
  }, [addNotification, socketUrl]);

  const latest = notifications[0];
  const stats = useMemo(
    () => [
      {
        label: "Live events",
        value: String(notifications.length).padStart(2, "0"),
      },
      { label: "Socket", value: isConnected ? "online" : "offline" },
      { label: "Alerts", value: "browser + toast" },
    ],
    [isConnected, notifications.length],
  );

  return (
    <main className="showcase-shell">
      <section className="showcase-hero">
        <div className="hero-copy">
          <div className="eyebrow-row">
            <span className="eyebrow">Realtime notification system</span>
            <span className={`status-pill ${isConnected ? "is-on" : "is-off"}`}>
              {isConnected ? "socket live" : "socket waiting"}
            </span>
          </div>

          <h1>Built a live notification pipeline that feels instant.</h1>

          <p className="hero-text">
            Express, BullMQ, Socket.IO, and React working together to push
            queued events into a polished user experience.
          </p>

          <div className="action-row">
            <button
              className="primary-btn"
              onClick={requestNotificationPermission}
            >
              Enable alerts
            </button>
            <button className="secondary-btn" onClick={clearNotifications}>
              Clear feed
            </button>
          </div>

          <div className="stats-grid">
            {stats.map((stat) => (
              <article key={stat.label} className="stat-card">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </article>
            ))}
          </div>
        </div>

        <aside className="preview-panel">
          <div className="preview-glow" />
          <div className="preview-header">
            <span>Live preview</span>
            <span>notification stream</span>
          </div>

          <div className="preview-main">
            <div className="preview-badge">Realtime delivery</div>
            <h2>{latest?.message ?? "Waiting for the first notification"}</h2>
            <p>
              {latest
                ? `Delivered at ${formatTime(latest.createdAt)}${latest.jobId ? ` · job ${latest.jobId}` : ""}`
                : "Trigger a queue event and watch it arrive here, instantly."}
            </p>
          </div>

          <div className="preview-footer">
            <div>
              <span>Engine</span>
              <strong>BullMQ</strong>
            </div>
            <div>
              <span>Transport</span>
              <strong>Socket.IO</strong>
            </div>
            <div>
              <span>UI</span>
              <strong>React</strong>
            </div>
          </div>
        </aside>
      </section>

      <section className="content-grid">
        <div className="panel feature-panel">
          <div className="panel-label">What this builds</div>
          <h3>Queue, broadcast, display.</h3>
          <p>
            Every notification goes through a backend queue, gets processed in a
            worker, then appears in the frontend feed and browser alert layer.
          </p>

          <div className="feature-list">
            <div>
              <span className="feature-dot" />
              <div>
                <strong>Queued jobs</strong>
                <p>Retryable delivery with BullMQ.</p>
              </div>
            </div>
            <div>
              <span className="feature-dot" />
              <div>
                <strong>Live socket push</strong>
                <p>Broadcasts events as soon as the worker completes them.</p>
              </div>
            </div>
            <div>
              <span className="feature-dot" />
              <div>
                <strong>Frontend showcase</strong>
                <p>Stylish notification feed with visual hierarchy.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="panel feed-panel">
          <div className="panel-topline">
            <div>
              <div className="panel-label">Activity feed</div>
              <h3>Latest notifications</h3>
            </div>
            <button className="ghost-btn" onClick={clearNotifications}>
              Reset
            </button>
          </div>

          {notifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-ring" />
              <p>
                No live events yet. Send one from the backend to animate the
                feed.
              </p>
            </div>
          ) : (
            <div className="notification-list">
              {notifications.map((item, index) => (
                <article key={item.id} className="notification-card">
                  <div className="notification-index">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="notification-copy">
                    <strong>{item.message}</strong>
                    <p>
                      {item.jobId ? `Job ${item.jobId}` : "Direct socket event"}{" "}
                      · {formatTime(item.createdAt)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default App;
