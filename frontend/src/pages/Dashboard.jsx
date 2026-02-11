import React, { useEffect, useState } from "react";

/* -------------------- Helpers -------------------- */

function formatDateTime(isoString) {
  const date = new Date(isoString);

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

function formatAttendees(attendees = []) {
  if (!attendees || attendees.length === 0) return "No attendees";
  return attendees.map(a => a.email).join(", ");
}

/* -------------------- Component -------------------- */

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("http://localhost:5000/api/dashboard");

        if (!res.ok) {
          throw new Error("Dashboard data not ready yet");
        }

        const dashboardData = await res.json();
        setData(dashboardData);
      } catch (err) {
        setError("Waiting for Boltic scheduled run...");
      } finally {
        setLoading(false);
      }
    }

    // initial fetch
    fetchDashboard();

    // auto-refresh every 60 seconds (matches Boltic schedule)
    const interval = setInterval(fetchDashboard, 60000);

    return () => clearInterval(interval);
  }, []);

  /* -------------------- UI States -------------------- */

  if (loading) return <h2 className="status-text">Loading dashboard...</h2>;
  if (error) return <h2 className="status-text">{error}</h2>;

  /* -------------------- Render -------------------- */

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">📊 Automated Chaser Dashboard</h1>

      <div className="sections-wrapper">
        <Section title="🎉 Yesterday" events={data?.yesterday || []} />
        <Section title="📅 Today" events={data?.today || []} />
        <Section title="⏭️ Tomorrow" events={data?.tomorrow || []} />
      </div>
    </div>
  );
}

/* -------------------- Section Component -------------------- */

function Section({ title, events }) {
  return (
    <div className="section-card">
      <h2>{title}</h2>

      {events.length === 0 ? (
        <p className="empty-text">No tasks</p>
      ) : (
        <ul className="task-list">
          {events.map(event => (
            <li key={event.id} className="task-item">
              <div className="task-title">{event.summary}</div>

              {event.location && (
                <div className="task-meta">📍 {event.location}</div>
              )}

              <div className="task-meta">
                ⏰ {formatDateTime(event.startDateTime)} →{" "}
                {formatDateTime(event.endDateTime)}
              </div>

              <div className="task-meta">
                👥 {formatAttendees(event.attendees)}
              </div>

              {event.hangoutLink && (
                <div className="task-meta">
                  🔗{" "}
                  <a
                    href={event.hangoutLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Join Google Meet
                  </a>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}