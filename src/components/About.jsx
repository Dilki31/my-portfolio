function About() {
  const skills = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Git', 'Figma', 'Bootstrap', 'Responsive Design'];

  return (
    <div>
      <h2> About Me</h2>
      <div className="card">
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          <strong>🎓 Education:</strong> ICT Degree, Computer Science
        </p>
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          <strong>🎯 Career Aspiration:</strong> Frontend Developer / HCI Specialist
        </p>
        <p style={{ fontSize: '18px', marginBottom: '20px' }}>
          <strong>🚀 What I do:</strong> I build websites applying HCI principles like User-centered design, Accessibility, and Responsive design.
        </p>
        <p style={{ fontSize: '18px', marginBottom: '15px' }}>
          <strong>💻 Technical Skills:</strong>
        </p>
        <div className="skills">
          {skills.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;