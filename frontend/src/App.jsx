import { useState } from "react";
import "./App.css";

function App() {
  const [targetRole, setTargetRole] = useState("Java Developer");

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">SkillTrace</h2>

        <nav>
          <a className="active" href="#dashboard">Dashboard</a>
          <a href="#skills">My Skills</a>
          <a href="#assessments">Assessments</a>
          <a href="#roadmap">Learning Roadmap</a>
          <a href="#profile">Profile</a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Track your skills. Prepare for your dream role.</p>
          </div>

          <div className="user-avatar">M</div>
        </header>

        <section className="welcome">
          <h2>Welcome to SkillTrace 👋</h2>
          <p>
            Discover your skill gaps and build a personalized learning path
            for your career.
          </p>
        </section>

        <section className="role-section">
          <label htmlFor="targetRole">Your target role</label>

          <select
            id="targetRole"
            value={targetRole}
            onChange={(event) => setTargetRole(event.target.value)}
          >
            <option>Java Developer</option>
            <option>Frontend Developer</option>
            <option>Full Stack Developer</option>
            <option>Software Engineer</option>
          </select>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>Skills Tracked</h3>
            <p className="stat-number">12</p>
            <span>Across your target role</span>
          </div>

          <div className="stat-card">
            <h3>Skills Demonstrated</h3>
            <p className="stat-number">5</p>
            <span>Supported by assessment evidence</span>
          </div>

          <div className="stat-card">
            <h3>Learning Progress</h3>
            <p className="stat-number">35%</p>
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <h2>Skill Gap Overview</h2>
            <p className="muted">
              Your current progress toward becoming a {targetRole}.
            </p>

            <div className="skill-row">
              <span>Java</span>
              <div className="skill-bar">
                <div style={{ width: "80%" }}></div>
              </div>
              <strong>80%</strong>
            </div>

            <div className="skill-row">
              <span>SQL</span>
              <div className="skill-bar">
                <div style={{ width: "60%" }}></div>
              </div>
              <strong>60%</strong>
            </div>

            <div className="skill-row">
              <span>Data Structures</span>
              <div className="skill-bar">
                <div style={{ width: "35%" }}></div>
              </div>
              <strong>35%</strong>
            </div>

            <div className="skill-row">
              <span>Spring Boot</span>
              <div className="skill-bar">
                <div style={{ width: "20%" }}></div>
              </div>
              <strong>20%</strong>
            </div>
          </div>

          <div className="panel">
            <h2>Recommended Next Steps</h2>

            <div className="task">
              <div>
                <strong>Complete Java OOP assessment</strong>
                <p className="muted">Validate your Core Java skills</p>
              </div>
              <span className="badge">High priority</span>
            </div>

            <div className="task">
              <div>
                <strong>Practice SQL joins</strong>
                <p className="muted">Strengthen database skills</p>
              </div>
              <span className="badge">Medium</span>
            </div>

            <div className="task">
              <div>
                <strong>Start Spring Boot basics</strong>
                <p className="muted">Build backend development skills</p>
              </div>
              <span className="badge">Medium</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;