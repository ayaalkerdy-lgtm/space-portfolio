
import { useState } from 'react';

export default function Skills() {
  const skillsList = [
    { name: 'Web Development', percent: 95 },
    { name: 'Brand Identity', percent: 80 },
    { name: 'Logo Design', percent: 90 },
    { name: 'React & Redux', percent: 92 },
    { name: 'UI/UX Design', percent: 85 },
  ];

  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? skillsList.length - 3 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= skillsList.length - 3 ? 0 : prev + 1));
  };

  const visibleSkills = skillsList.slice(startIndex, startIndex + 3);

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="skills-box">
          <h2>Skills</h2>
          <p>
            Here are my core technical and creative skills honed through building
            modern full-stack applications and interactive user interfaces.
          </p>

          <div className="skills-slider">
            <button onClick={handlePrev} className="slider-arrow">‹</button>

            <div className="skills-grid">
              {visibleSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div
                    className="skill-circle"
                    style={{
                      background: `conic-gradient(#aa367c ${skill.percent * 3.6}deg, #4a2fbd 0deg)`,
                    }}
                  >
                    <div className="skill-inner">{skill.percent}%</div>
                  </div>
                  <h5>{skill.name}</h5>
                </div>
              ))}
            </div>

            <button onClick={handleNext} className="slider-arrow">›</button>
          </div>
        </div>
      </div>
    </section>
  );
}