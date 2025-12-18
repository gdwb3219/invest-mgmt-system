import "./App.css";

function App() {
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

        <main className="content">
          <section className="section">
            <h2 className="section__title">오늘의 이력 요약</h2>
            <div className="grid grid--summary">
              <div className="card">
                <p className="card__label">변경된 시트</p>
                <p className="card__value">5</p>
                <p className="card__sub">어제 대비 +2</p>
              </div>
              <div className="card">
                <p className="card__label">신규 컬럼</p>
                <p className="card__value">12</p>
                <p className="card__sub">어제 대비 +4</p>
              </div>
              <div className="card">
                <p className="card__label">삭제 컬럼</p>
                <p className="card__value">3</p>
                <p className="card__sub">어제 대비 -1</p>
              </div>
              <div className="card">
                <p className="card__label">타입 변경</p>
                <p className="card__value">7</p>
                <p className="card__sub">주의 필요</p>
              </div>
            </div>
          </section>

          <section className="section section--two-column">
            <div className="panel">
              <div className="panel__header">
                <h3 className="panel__title">시트 버전 타임라인</h3>
              </div>
              <div className="panel__body panel__body--placeholder">
                버전 그래프 / 타임라인 컴포넌트 자리
              </div>
            </div>

            <div className="panel">
              <div className="panel__header">
                <h3 className="panel__title">최근 변경 상위 시트</h3>
              </div>
              <div className="panel__body panel__body--placeholder">
                시트별 변경량 테이블 자리
              </div>
            </div>
          </section>

          <section className="section section--two-column">
            <div className="panel panel--wide">
              <div className="panel__header">
                <h3 className="panel__title">버전 비교 상세</h3>
                <div className="panel__actions">
                  <select className="panel__select">
                    <option>v10 (최신)</option>
                    <option>v9</option>
                    <option>v8</option>
                  </select>
                  <span className="panel__vs">vs</span>
                  <select className="panel__select">
                    <option>v9</option>
                    <option>v8</option>
                    <option>v7</option>
                  </select>
                </div>
              </div>
              <div className="panel__body panel__body--placeholder">
                컬럼 Diff 테이블 / Side-by-side 비교 컴포넌트 자리
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
