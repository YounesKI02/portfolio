const projects = [
  {
    id: 1,
    title: "Chocolate Cake",
    description: "A recipe webpage built with HTML and CSS, showcasing the ingredients and instructions for making a chocolate cake, styled with custom fonts, colors, and sections to create a clean and visually appealing layout.",
    link: "https://github.com"
  },
  {
    id: 2,
    title: "Smart City",
    description: "A data-driven project that uses data science techniques to analyze and visualize urban data, helping cities make smarter decisions to improve infrastructure and the quality of life for citizens.",
    link: "https://github.com"
  },
  {
    id: 3,
    title: "Currency Converter",
    description: "A web app that converts currencies using exchange rates, built with HTML, CSS, and JavaScript.",
    link: "https://github.com"
  }
]

function Projects() {
  return (
    <section className="section">
      <h2>My Projects</h2>
      <div className="cards">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer" className="btn">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
