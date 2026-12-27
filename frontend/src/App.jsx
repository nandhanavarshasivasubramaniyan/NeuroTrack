
import { useState } from 'react';
import './App.css';

const initialAnalyses = [
  { id: 1, name: 'EMG Analysis 01', date: '27 Dec 2026', rms: '0.394', mav: '0.330', peak: '0.916', frequency: '50.78 Hz', status: 'Completed' },
  { id: 2, name: 'EMG Analysis 02', date: '26 Dec 2026', rms: '0.421', mav: '0.352', peak: '0.921', frequency: '48.50 Hz', status: 'Completed' },
  { id: 3, name: 'EMG Analysis 03', date: '24 Dec 2026', rms: '0.365', mav: '0.298', peak: '0.850', frequency: '52.10 Hz', status: 'Completed' }
];

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('Dashboard');
  const [analyses, setAnalyses] = useState(initialAnalyses);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const greeting = new Date().getHours() < 12
    ? 'Good morning'
    : new Date().getHours() < 17
      ? 'Good afternoon'
      : 'Good evening';

  function login(e) {
    e.preventDefault();
    if (!email || !password) return;
    setUser({ name: name.trim() || email.split('@')[0], email });
  }

  function logout() {
    setUser(null);
    setPassword('');
    setPage('Dashboard');
  }

  const latest = analyses[0];

  if (!user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="brand-icon">N</div>
          <h1>NeuroTrack</h1>
          <p className="login-subtitle">EMG Signal Analysis Platform</p>
          <h2>Welcome back</h2>
          <p>Sign in to access your dashboard</p>
          <form onSubmit={login}>
            <label>Your name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
            <label>Email address</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" />
            <label>Password</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
            <button className="primary-button" type="submit">Sign in →</button>
          </form>
          <p className="login-note">NeuroTrack · Muscle Activity Monitoring</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">N</div>
          <span>NeuroTrack</span>
        </div>
        <p className="nav-label">WORKSPACE</p>
        {[
          ['Dashboard', '▦'],
          ['Signal Analysis', '〰'],
          ['Analysis History', '◷'],
          ['Reports', '▤']
        ].map(([item, icon]) => (
          <button key={item} className={`nav-item ${page === item ? 'active' : ''}`} onClick={() => setPage(item)}>
            <span>{icon}</span>{item}
          </button>
        ))}
        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div><strong>{user.name}</strong><small>{user.email}</small></div>
          </div>
          <button className="nav-item logout-button" onClick={logout}>↪ Sign out</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><span className="breadcrumb">Workspace / </span>{page}</div>
          <div className="top-user">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <span>{user.name}</span>
          </div>
        </header>

        {page === 'Dashboard' && (
          <>
            <section className="welcome-section">
              <div>
                <p className="eyebrow">YOUR OVERVIEW</p>
                <h1>{greeting}, {user.name} 👋</h1>
                <p>Welcome back to NeuroTrack. Here's your muscle activity analysis overview.</p>
              </div>
              <button className="primary-button small-button" onClick={() => setPage('Signal Analysis')}>+ New Analysis</button>
            </section>

            <section className="metric-grid">
              {[
                ['Total Analyses', analyses.length, '▦'],
                ['Latest RMS', latest?.rms || '—', '∿'],
                ['Latest MAV', latest?.mav || '—', '⌁'],
                ['Dominant Frequency', latest?.frequency || '—', '〰']
              ].map(([label, value, icon]) => (
                <div className="metric-card" key={label}>
                  <div className="metric-top"><span>{label}</span><span className="metric-icon">{icon}</span></div>
                  <h2>{value}</h2>
                  <small>Based on your analysis records</small>
                </div>
              ))}
            </section>

            <section className="content-card">
              <div className="section-heading">
                <div><h2>Recent Analyses</h2><p>Your latest EMG signal analysis records</p></div>
                <button className="text-button" onClick={() => setPage('Analysis History')}>View all →</button>
              </div>
              <AnalysisTable analyses={analyses.slice(0, 5)} />
            </section>

            <section className="content-card quick-card">
              <div><h2>Start a new analysis</h2><p>Upload an EMG CSV file to calculate signal features and visualize the results.</p></div>
              <button className="primary-button" onClick={() => setPage('Signal Analysis')}>Analyze Signal →</button>
            </section>
          </>
        )}

        {page === 'Analysis History' && (
          <section className="content-card page-card">
            <h2>Analysis History</h2>
            <p>Review your previous EMG analysis records.</p>
            <AnalysisTable analyses={analyses} />
          </section>
        )}

        {page === 'Reports' && (
          <section className="content-card page-card">
            <h2>Reports</h2>
            <p>Your saved analysis reports will appear here.</p>
            <AnalysisTable analyses={analyses} />
          </section>
        )}

        {page === 'Signal Analysis' && (
          <section className="content-card page-card">
            <h2>EMG Signal Analysis</h2>
            <p>Upload a CSV file containing your EMG signal samples.</p>
            <SignalUpload onResult={result => {
              const entry = {
                id: Date.now(),
                name: `EMG Analysis ${String(analyses.length + 1).padStart(2, '0')}`,
                date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                rms: Number(result.rms).toFixed(3),
                mav: Number(result.mav).toFixed(3),
                peak: Number(result.peak).toFixed(3),
                frequency: `${Number(result.dominant_frequency).toFixed(2)} Hz`,
                status: 'Completed'
              };
              setAnalyses(prev => [entry, ...prev]);
              setPage('Dashboard');
            }} />
          </section>
        )}
        <footer>© 2026 NeuroTrack · EMG Signal Analysis Platform</footer>
      </main>
    </div>
  );
}

function AnalysisTable({ analyses }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Analysis</th><th>Date</th><th>RMS</th><th>MAV</th><th>Peak</th><th>Frequency</th><th>Status</th></tr></thead>
        <tbody>
          {analyses.map(a => (
            <tr key={a.id}>
              <td><strong>{a.name}</strong></td><td>{a.date}</td><td>{a.rms}</td><td>{a.mav}</td><td>{a.peak}</td><td>{a.frequency}</td>
              <td><span className="status-pill">{a.status}</span></td>
            </tr>
          ))}
          {analyses.length === 0 && <tr><td colSpan="7">No analyses yet.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

function SignalUpload({ onResult }) {
  const [file, setFile] = useState(null);
  const [samplingRate, setSamplingRate] = useState(1000);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function analyze() {
    if (!file) {
      setError('Please select a CSV file first.');
      return;
    }
    setLoading(true);
    setError('');
    const data = new FormData();
    data.append('file', file);
    data.append('sampling_rate', samplingRate);
    try {
      const response = await fetch('http://127.0.0.1:5000/api/analyze', {
        method: 'POST',
        body: data
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Analysis failed');
      onResult(result);
    } catch (err) {
      setError(err.message + '. Check that your backend is running.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="upload-panel">
      <label className="upload-drop">
        <span className="upload-symbol">↑</span>
        <strong>{file ? file.name : 'Choose your EMG CSV file'}</strong>
        <span>Click here to browse your computer</span>
        <input type="file" accept=".csv,text/csv" onChange={e => setFile(e.target.files[0])} hidden />
      </label>
      <label className="field-label">Sampling rate (Hz)</label>
      <input className="sampling-input" type="number" min="1" value={samplingRate} onChange={e => setSamplingRate(e.target.value)} />
      {error && <p className="error-message">{error}</p>}
      <button className="primary-button analyze-button" disabled={loading} onClick={analyze}>{loading ? 'Analyzing...' : 'Analyze Signal →'}</button>
    </div>
  );
}

export default App;
