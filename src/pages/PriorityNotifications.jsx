import { Link } from "react-router-dom";
import notifications from "../data/notifications";

const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const PriorityNotifications = () => {
  const [searchTerm, setSearchTerm] = React.useState("");

  const sortedNotifications = [...notifications]
    .filter((item) => {
      const searchValue = searchTerm.trim().toLowerCase();
      return (
        searchValue === "" ||
        item.title.toLowerCase().includes(searchValue) ||
        item.description.toLowerCase().includes(searchValue) ||
        item.type.toLowerCase().includes(searchValue)
      );
    })
    .sort((a, b) => priorityMap[b.type] - priorityMap[a.type]);

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <p className="eyebrow">Priority view</p>
          <h1 className="heading">Priority Notifications</h1>
          <p className="subtext">Most important updates are shown first for quick scanning.</p>
        </div>
        <Link to="/" className="nav-link">Back to all</Link>
      </div>

      <section className="search-panel">
        <input
          className="search-input"
          type="text"
          placeholder="Search priority alerts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="filter-btn" onClick={() => setSearchTerm("")}>Clear</button>
      </section>

      <p className="result-note">Showing {sortedNotifications.length} priority items</p>

      {sortedNotifications.map((item) => (
        <article key={item.id} className="card">
          <div className="card-top">
            <span className="badge">{item.type}</span>
            <span className="priority-tag">Priority {priorityMap[item.type]}</span>
          </div>
          <h3 className="title">{item.title}</h3>
          <p className="description">{item.description}</p>
          <p className="meta">
            <strong>Type:</strong> {item.type}
          </p>
        </article>
      ))}
    </div>
  );
};

export default PriorityNotifications;