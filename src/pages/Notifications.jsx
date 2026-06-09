import { useState } from "react";
import { Link } from "react-router-dom";
import notifications from "../data/notifications";

const Notifications = () => {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotifications = notifications.filter((item) => {
    const matchesFilter = filter === "All" || item.type === filter;
    const searchValue = searchTerm.trim().toLowerCase();
    const matchesSearch =
      searchValue === "" ||
      item.title.toLowerCase().includes(searchValue) ||
      item.description.toLowerCase().includes(searchValue) ||
      item.type.toLowerCase().includes(searchValue);

    return matchesFilter && matchesSearch;
  });

  const totalCount = notifications.length;
  const newCount = notifications.filter((item) => !item.read).length;
  const viewedCount = notifications.filter((item) => item.read).length;
  const categoryCount = new Set(notifications.map((item) => item.type)).size;

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <p className="eyebrow">Campus updates</p>
          <h1 className="heading">All Notifications</h1>
          <p className="subtext">Filter notifications by category and review what is new.</p>
        </div>
        <Link to="/priority" className="nav-link">Priority view</Link>
      </div>

      <section className="summary-grid">
        <article className="summary-card">
          <p>Total</p>
          <strong>{totalCount}</strong>
          <span>Notifications</span>
        </article>
        <article className="summary-card highlight">
          <p>New</p>
          <strong>{newCount}</strong>
          <span>Unread updates</span>
        </article>
        <article className="summary-card">
          <p>Viewed</p>
          <strong>{viewedCount}</strong>
          <span>Already checked</span>
        </article>
        <article className="summary-card">
          <p>Categories</p>
          <strong>{categoryCount}</strong>
          <span>Types available</span>
        </article>
      </section>

      <section className="quick-note">
        <h2>Quick note</h2>
        <p>Use the filter chips to focus on Placement, Result, or Event updates. The priority page helps you scan the most important items first.</p>
      </section>

      <section className="search-panel">
        <input
          className="search-input"
          type="text"
          placeholder="Search notifications by title, type, or detail..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="filter-btn" onClick={() => setSearchTerm("")}>Clear</button>
      </section>

      <p className="result-note">Showing {filteredNotifications.length} of {notifications.length} notifications</p>

      <div className="filters">
        <button className="filter-btn" onClick={() => setFilter("All")}>All</button>
        <button className="filter-btn" onClick={() => setFilter("Placement")}>Placement</button>
        <button className="filter-btn" onClick={() => setFilter("Result")}>Result</button>
        <button className="filter-btn" onClick={() => setFilter("Event")}>Event</button>
      </div>

      {filteredNotifications.map((item) => (
        <article key={item.id} className={`card ${item.read ? "viewed" : "new"}`}>
          <div className="card-top">
            <span className="badge">{item.type}</span>
            <span className={`pill ${item.read ? "pill-viewed" : "pill-new"}`}>
              {item.read ? "Viewed" : "New"}
            </span>
          </div>
          <h3 className="title">{item.title}</h3>
          <p className="description">{item.description}</p>
          <p className="meta">
            <strong>Type:</strong> {item.type}
          </p>
          <p className="meta">
            <strong>Status:</strong> {item.read ? "Viewed" : "New"}
          </p>
        </article>
      ))}
    </div>
  );
};

export default Notifications;