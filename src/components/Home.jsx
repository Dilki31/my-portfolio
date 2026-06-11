function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <img 
        src="/img_1_1666894036847.jpg" 
        alt="Dilki Nanayakkara" 
        className="profile-img"
        style={{ borderRadius: '50%', width: '226px', height: '240px', objectFit: 'cover' }}
      />
      <h1 style={{ 
        background: 'white',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontSize: '2.5rem'
      }}>
        Hello, I'm Dilki Nanayakkara
      </h1>
      <p style={{ fontSize: '18px', color: '#f3efef' }}>✨ React Developer | UI/UX Enthusiast | HCI Specialist </p>
      <p style={{ maxWidth: '600px', margin: '20px auto', color: '#f3f0f0' }}>
        I build user-friendly websites by applying Human-Computer Interaction principles.
      </p>
      <button className="btn" onClick={() => window.location.href='/about'}>
        Learn More About Me →
      </button>
    </div>
  );
}

export default Home;