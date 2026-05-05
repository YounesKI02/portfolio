const skills = {
  "Front-End": ["HTML", "CSS", "JavaScript", "React"],
  "Back-End": ["Node.js", "Express", "MongoDB"],
  "Tools": ["Git", "VS Code", "Vite", "Figma"]
}

function Skills() {
  return (
    <section className="section">
      <h2>My Skills</h2>
      <div className="cards">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-card">
            <h3>{category}</h3>
            <ul>
              {items.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
