
import { useState } from 'react';
import {
  Activity, LayoutDashboard, Upload, Brain,
  FileText, Settings, HeartPulse, Database
} from 'lucide-react';

import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

import './App.css';

const API = 'http://127.0.0.1:5000';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [file, setFile] = useState(null);
  const [samplingRate, setSamplingRate] = useState(1000);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Signal Analysis', icon: Activity },
    { name: 'Upload Dataset', icon: Upload },
    { name: 'Classification', icon: Brain },
    { name: 'Reports', icon: FileText },
    { name: 'Settings', icon: Settings }
  ];

  async function analyzeSignal() {
    if (!file) {
      setError('Please select an EMG CSV file.');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('sampling_rate', samplingRate);

    try {
      const response = await fetch(`${API}/api/analyze`, {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      setResults(data);
      setActivePage('Signal Analysis');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const stats = results?.features;

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <HeartPulse size={30} />
          <div>
            <h2>NeuroTrack</h2>
            <span>EMG ANALYTICS</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-footer">
          NEUROTRACK v1.0
          <p>EMG Monitoring Platform</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>EMG Signal Analysis Platform</p>
          </div>
          <div className="profile">
            <div className="status-dot" />
            <span>{results ? 'Analysis Complete' : 'System Ready'}</span>
          </div>
        </header>

        <section className="welcome">
          <div>
            <h2>Welcome to NeuroTrack</h2>
            <p>
              Upload and analyze electromyography signals
              using digital signal processing.
            </p>
          </div>
          <Activity size={48} />
        </section>

        <section className="upload-card">
          <h3><Upload size={20} /> Upload EMG Dataset</h3>
          <p>Select a CSV file containing numeric EMG samples.</p>

          <input
            type="file"
            accept=".csv"
            onChange={e => {
              setFile(e.target.files[0]);
              setResults(null);
              setError('');
            }}
          />

          {file && <p>Selected: {file.name}</p>}

          <label>Sampling frequency (Hz)</label>
          <input
            type="number"
            min="1"
            value={samplingRate}
            onChange={e => setSamplingRate(e.target.value)}
          />

          <button
            className="analyze-button"
            onClick={analyzeSignal}
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Analyze EMG Signal'}
          </button>

          {error && <p className="error-message">{error}</p>}
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span>Signal Samples</span>
            <h2>{results ? results.samples : '--'}</h2>
          </div>
          <div className="stat-card">
            <span>RMS Value</span>
            <h2>{stats ? stats.rms : '--'}</h2>
          </div>
          <div className="stat-card">
            <span>Peak Amplitude</span>
            <h2>{stats ? stats.peak : '--'}</h2>
          </div>
          <div className="stat-card">
            <span>Dominant Frequency</span>
            <h2>{stats ? `${stats.dominant_frequency} Hz` : '--'}</h2>
          </div>
        </section>

        <section className="chart-card">
          <div className="section-heading">
            <div>
              <h3>EMG Signal Visualization</h3>
              <p>
                {results
                  ? `Actual uploaded signal: ${results.filename}`
                  : 'Upload a dataset to display its waveform'}
              </p>
            </div>
            <span className="live-label">EMG WAVEFORM</span>
          </div>

          {results ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={results.waveform}>
                <CartesianGrid strokeDasharray="3 3" stroke="#263449" />
                <XAxis dataKey="time" stroke="#8292a8" />
                <YAxis stroke="#8292a8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amplitude"
                  stroke="#35d0bd"
                  dot={false}
                  strokeWidth={2}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="empty-state">
              <Database size={35} />
              <p>No EMG dataset analyzed yet.</p>
            </div>
          )}
        </section>

        {results && (
          <>
            <section className="bottom-grid">
              <div className="info-card">
                <h3>Signal Features</h3>
                <p>RMS: {stats.rms}</p>
                <p>MAV: {stats.mav}</p>
                <p>Peak: {stats.peak}</p>
                <p>Standard Deviation: {stats.standard_deviation}</p>
                <p>Sampling Rate: {results.sampling_rate} Hz</p>
              </div>

              <div className="info-card">
                <h3>Bispectrum Analysis</h3>
                <p>Matrix: 32 × 32</p>
                <p>Third-order spectral estimate</p>
                <p>Signal: {results.filename}</p>
                <p>Samples: {results.samples}</p>
              </div>
            </section>

            <section className="chart-card">
              <h3>Bispectrum Magnitude</h3>
              <p>Numerical magnitude matrix</p>
              <div className="bispectrum-grid">
                {results.bispectrum.flat().map((value, i) => (
                  <div
                    key={i}
                    title={`Magnitude: ${value}`}
                    style={{
                      background: `rgba(53, 208, 189, ${
                        Math.min(1, value / (
                          Math.max(...results.bispectrum.flat(), 0.000001)
                        ))
                      })`
                    }}
                  />
                ))}
              </div>
            </section>
          </>
        )}

        <section className="info-card">
          <h3>Analysis Workflow</h3>
          <p>01. Upload EMG dataset</p>
          <p>02. Calculate signal features</p>
          <p>03. Perform frequency analysis</p>
          <p>04. Estimate bispectrum</p>
          <p>05. Classification: not configured</p>
        </section>
      </main>
    </div>
  );
}

export default App;
