import React from "react";

export default function YesterdayCard({ data }) {
  return (
    <div className="section-card">
      <h2>🎉 Yesterday</h2>
      <p className="empty-text">{data?.message}</p>
      <ul className="task-list">
        {data?.events?.map((event, index) => (
          <li key={index} className="task-item">{event.summary}</li>
        ))}
      </ul>
    </div>
  );
}