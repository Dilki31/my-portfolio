const projects = [
  {
    title: '🛒 E-Commerce Website',
    description: 'An online store built with React and Bootstrap. Features a user-friendly interface and smooth navigation.',
    tech: 'React, Bootstrap, Context API',
    repo: 'https://github.com/dilki31/ecommerce',
    img: 'https://via.placeholder.com/400x200/667eea/white?text=E-Commerce',
    color: '#667eea'
  },
  {
    title: '⛅ Weather App',
    description: 'A weather app that displays real-time data using an API. Simple UI with accurate information.',
    tech: 'React, Axios, OpenWeather API',
    repo: 'https://github.com/dilki31/weather-app',
    img: 'https://via.placeholder.com/400x200/764ba2/white?text=Weather+App',
    color: '#764ba2'
  },
  {
    title: '🎯 HCI Portfolio',
    description: 'This portfolio website itself. All HCI principles are applied including accessibility, feedback, and user-centered design.',
    tech: 'React, React Router, CSS',
    repo: 'https://github.com/dilki31/portfolio',
    img: 'https://via.placeholder.com/400x200/f093fb/white?text=HCI+Portfolio',
    color: '#f093fb'
  }
];

function Projects() {
  return (
    <div>
      <h2>📁 My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.img} alt={project.title} />
            <h2 style={{ color: project.color }}>{project.title}</h2>
            <p>{project.description}</p>
            <p><strong>🔧 Technologies:</strong> {project.tech}</p>
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn" style={{ display: 'inline-block', marginTop: '15px', textDecoration: 'none' }}>
              🔗 View GitHub Repository
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;