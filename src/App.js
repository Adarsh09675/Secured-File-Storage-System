import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import FileUpload from './components/FileUpload';
import FileCard from './components/FileCard';
import { auth } from './firebase';
import { signInAnonymously } from 'firebase/auth';
import './App.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [files, setFiles] = useState([]);
  const [user, setUser] = useState(null);

  const handleLoginSubmit = async ({ username, password }) => {
    // Updated credentials to "Adarsh"
    if (username.toLowerCase() === 'adarsh' && password === '123') {
      try {
        await signInAnonymously(auth);
        setLoggedIn(true);
        setUser('Adarsh');
      } catch (error) {
        console.error("Firebase Auth failed:", error);
        alert("Security initialization failed. Please check your Firebase settings.");
      }
    } else {
      alert('Invalid credentials. Hint: use adarsh / 123');
    }
  };

  const handleFileUploaded = (fileData) => {
    setFiles((prev) => [...prev, fileData]);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="App">
      {loggedIn ? (
        <div className="dashboard-container">
          <header className="dashboard-header">
            <div className="logo">
              🛡️ <span>SecureDrive</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Welcome, <strong>{user}</strong></span>
              <button onClick={handleLogout} style={{ background: 'transparent', border: '1px solid var(--border-color)', padding: '8px 16px' }}>
                Logout
              </button>
            </div>
          </header>

          <main>
            <section className="upload-section">
              <FileUpload onFileUploaded={handleFileUploaded} />
            </section>

            <section className="files-section">
              <h2 style={{ marginBottom: '20px', marginTop: '40px' }}>Your Secure Files</h2>
              {files.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📁</div>
                  <p>No files uploaded yet. Secure your first file above!</p>
                </div>
              ) : (
                <div className="file-grid">
                  {files.map((file, i) => (
                    <FileCard key={i} file={file} />
                  ))}
                </div>
              )}
            </section>
          </main>
        </div>
      ) : (
        <LoginForm onSubmit={handleLoginSubmit} />
      )}
    </div>
  );
}

export default App;
