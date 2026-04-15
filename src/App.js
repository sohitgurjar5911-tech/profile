
import React from 'react';
import './App.css';

function App() {
  const user = {
    name: "sohit",
    title: "Full Stack Developer",
  
    skills: ["React", "JavaScript", "CSS", "Node.js"]
  };

  return (
    <div className="App">
      <header className="header">
        <h1>{user.name}</h1>
        <p>{user.title}</p>
      </header>

      <main className="profile-card">
        <img 
          src="https://via.placeholder.com/150" 
          alt="Profile" 
          className="profile-img" 
        />
        <p>{user.bio}</p>
        
        <div className="skills-section">
          <h3>Skills</h3>
          <ul>
            {user.skills.map(skill => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;