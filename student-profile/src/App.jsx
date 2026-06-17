import { useState } from 'react';
import './App.css';

const studentData = {
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', 
  fullName: 'Tran Viet Thanh', 
  studentID: 'HE180818',   
  className: 'SE2009 - NJ',
  major: 'Software Engineering',
  hobbies: ['Coding', 'Football', 'Reading', 'Music'], 
};

function App() {
  const [isOnline, setIsOnline] = useState(true); 
  const [isDarkMode, setIsDarkMode] = useState(false); 
  const [likes, setLikes] = useState(0); 

  return (
    <div className={`app-container ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      
      <button className="toggle-btn" onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <div className="profile-card">
        
        <img src={studentData.avatar} alt="Avatar" className="avatar" />
        <h2>{studentData.fullName}</h2>
        <p><strong>Student ID:</strong> {studentData.studentID}</p>
        <p><strong>Class:</strong> {studentData.className}</p>
        <p><strong>Major:</strong> {studentData.major}</p>

        <div className="section">
          <strong>Status: </strong>
          <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
          <br />
          <button className="sub-btn" onClick={() => setIsOnline(!isOnline)}>Toggle Status</button>
        </div>

        <div className="section">
          <h3>Hobbies</h3>
          <div className="hobbies-list">
            {studentData.hobbies.map((hobby, index) => (
              <span key={index} className="hobby-item">{hobby}</span>
            ))}
          </div>
        </div>

        <div className="section">
          <p>👍 Total Likes: <strong>{likes}</strong></p>
          <button className="like-btn" onClick={() => setLikes(likes + 1)}>Like ❤️</button>
        </div>

      </div>
    </div>
  );
}

export default App;