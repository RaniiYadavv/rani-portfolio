import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Indux Solar</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Apr 2025 – Aug 2025. Built Lead Management Pages to fetch, display, and filter customer leads with export options. Developed a Report Dashboard to visualize team activities and business KPIs using charts. Designed responsive UIs with React, TypeScript, and Tailwind CSS. Implemented role-based authentication (Super Admin, Admin, Customer) using Redux Toolkit. Managed MongoDB/PostgreSQL and Node.js/Express REST APIs end-to-end.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Information Technology</h4>
                <h5>G.H.Raisoni College, Pune · SPPU</h5>
              </div>
              <h3>2023–27</h3>
            </div>
            <p>
              Currently in second year, building strong foundations in full-stack development, data structures, algorithms, and system design. Actively working on personal and open-source projects to apply classroom knowledge to real-world problems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HSC</h4>
                <h5>Sardar Vallabhbhai Patel Jr. College, Mumbai</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed Higher Secondary Certificate with 57%. Built the academic foundation that sparked a passion for technology and problem-solving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
