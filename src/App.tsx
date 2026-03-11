import { useState } from 'react'
import './App.css'

type Screen = 'UPLOAD' | 'ANALYZING' | 'RESULTS'

interface Skill {
  name: string
  status: 'correct' | 'incorrect' | 'warning'
  detail: string
}

function App() {
  const [screen, setScreen] = useState<Screen>('UPLOAD')
  const [file, setFile] = useState<File | null>(null)
  const [skills, setSkills] = useState<Skill[]>([
    { name: 'React.js', status: 'correct', detail: 'Found in projects and experience' },
    { name: 'TypeScript', status: 'correct', detail: 'Verified through project descriptions' },
    { name: 'Python', status: 'warning', detail: 'Mentioned but no specific project proof' },
    { name: 'Cloud Architecture', status: 'incorrect', detail: 'Not supported by the resume content' },
  ])

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setScreen('ANALYZING')
      
      // Simulate analysis
      setTimeout(() => {
        setScreen('RESULTS')
      }, 3000)
    }
  }

  return (
    <div className="app-container">
      <nav className="navbar">
        <h2 className="gradient-text">ResumeTruth AI</h2>
      </nav>

      <main className="main-content">
        {screen === 'UPLOAD' && (
          <div className="screen-1 glass-card animate-in">
            <h1>Verify Your Resume Skills</h1>
            <p className="text-secondary">Upload your CV to check if your listed skills match your experience.</p>
            
            <div className="upload-zone">
              <input 
                type="file" 
                id="resume-upload" 
                hidden 
                accept=".pdf,.docx"
                onChange={handleUpload}
              />
              <label htmlFor="resume-upload" className="upload-label">
                <div className="upload-icon">📄</div>
                <span>Click to upload or drag & drop</span>
                <small>PDF or DOCX (Max 5MB)</small>
              </label>
            </div>
          </div>
        )}

        {screen === 'ANALYZING' && (
          <div className="screen-2 glass-card animate-in center">
            <div className="loader"></div>
            <h2>Analyzing {file?.name}...</h2>
            <p className="text-secondary">Extracting skills and cross-referencing experience items.</p>
          </div>
        )}

        {screen === 'RESULTS' && (
          <div className="screen-3 glass-card animate-in">
            <div className="results-header">
              <h3>Skill Truth Report</h3>
              <button className="btn-premium" onClick={() => setScreen('UPLOAD')}>
                Verify Another
              </button>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className={`skill-card ${skill.status}`}>
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className={`status-badge ${skill.status}`}>
                      {skill.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="skill-detail">{skill.detail}</p>
                </div>
              ))}
            </div>

            <div className="summary-section">
              <h4>Truth Score: <span className="gradient-text">85%</span></h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
