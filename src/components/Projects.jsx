
import { useState } from 'react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState(1);

  const projectsData = [
    {
      title: 'Business Startup',
      description: 'Design & Development',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'E-Commerce Platform',
      description: 'React, Redux & Stripe API',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Space Dashboard',
      description: 'Data Visualization & UI',
      img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Mobile Banking App',
      description: 'UI/UX & Frontend Architecture',
      img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'AI Analytics Tool',
      description: 'Full-Stack Web Application',
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Cloud SaaS Portal',
      description: 'Responsive Design & REST API',
      img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2>Projects</h2>
        <p>
          Explore some of my featured projects across web development, UI/UX design,
          and interactive front-end systems.
        </p>

        {/* Tabs */}
        <div className="project-tabs">
          <button
            className={`tab-btn first ${activeTab === 1 ? 'active' : ''}`}
            onClick={() => setActiveTab(1)}
          >
            Tab 1
          </button>
          <button
            className={`tab-btn second ${activeTab === 2 ? 'active' : ''}`}
            onClick={() => setActiveTab(2)}
          >
            Tab 2
          </button>
          <button
            className={`tab-btn third ${activeTab === 3 ? 'active' : ''}`}
            onClick={() => setActiveTab(3)}
          >
            Tab 3
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 1 && (
          <div className="projects-grid">
            {projectsData.map((proj, idx) => (
              <div key={idx} className="proj-card">
                <img src={proj.img} alt={proj.title} />
                <div className="proj-overlay">
                  <h4>{proj.title}</h4>
                  <span>{proj.description}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <div className="tab-placeholder">
            <p>More full-stack and mobile applications coming soon in Tab 2.</p>
          </div>
        )}

        {activeTab === 3 && (
          <div className="tab-placeholder">
            <p>Open-source packages and UI design experiments will be showcased here.</p>
          </div>
        )}
      </div>
    </section>
  );
}