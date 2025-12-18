import React from "react";

function MainLayout({ children }) {
  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="sidebar__logo">
          <span className="sidebar__logo-dot" />
          <span className="sidebar__logo-text">Invest Board</span>
        </div>

        <nav className="sidebar__nav">
          <button className="nav-item nav-item--active">Dashboard</button>
          <button className="nav-item">Sheets</button>
          <button className="nav-item">History</button>
          <button className="nav-item">Reports</button>
          <button className="nav-item">Settings</button>
        </nav>
      </aside>

      <div className="main">
        <header className="header">
          <div className="header__search">
            <input
              type="text"
              placeholder="Search sheets..."
              className="header__search-input"
            />
          </div>
          <div className="header__right">
            <button className="header__icon-btn">🔔</button>
            <div className="header__avatar">KD</div>
          </div>
        </header>

        <main className="content">{children}</main>
      </div>
    </div>
  );
}

export default MainLayout;


