# NeuroTrack
EMG Signal Analysis and Muscle Activity Monitoring Platform
# NeuroTrack – EMG Signal Analysis & Muscle Activity Monitoring

NeuroTrack is a web-based EMG signal analysis platform designed to process, visualize, and extract meaningful features from Electromyography (EMG) signals.

The platform combines signal processing with an interactive dashboard to help explore muscle activity patterns.

## 🚀 Features

- **CSV Upload:** Upload EMG signal datasets for analysis.
- **Signal Processing:** Process uploaded signals using Python.
- **Feature Extraction:** Calculate RMS, MAV, peak amplitude, and standard deviation.
- **Frequency Analysis:** Estimate dominant frequency using Welch's Power Spectral Density (PSD).
- **Bispectrum Analysis:** Estimate and visualize bispectrum magnitude.
- **Interactive Dashboard:** Display signal waveforms, extracted features, and analysis results.

## 🏗️ System Architecture

```text
       EMG CSV Dataset
              |
              v
      React Frontend
       (Vite Dashboard)
              |
              v
       Flask REST API
              |
              v
       Python ML Engine
        (NumPy / SciPy)
              |
       +------+------+
       |             |
       v             v
 Feature Extraction  Bispectrum
       |             |
       +------+------+
              |
              v
       Analysis Results
              |
              v
      Interactive Dashboard
```

## 🛠️ Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Visualization | Recharts |
| Backend | Python, Flask, Flask-CORS |
| Signal Processing | NumPy, SciPy, Pandas |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
NeuroTrack/
│
├── backend/
│   └── app.py
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── ml-engine/
│   ├── signal_analysis.py
│   └── test_analysis.py
│
├── datasets/
│   └── test_emg.csv
│
├── docs/
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/nandhanavarshasivasubramaniyan/NeuroTrack.git
cd NeuroTrack
```

### 2. Set up the frontend

```bash
cd frontend
npm install
npm install recharts lucide-react
npm run dev
```

Open the local URL displayed in your terminal.

### 3. Set up the backend

Open another terminal:

```bash
cd backend
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install flask flask-cors numpy scipy pandas
```

Start the backend:

```bash
python app.py
```

The backend runs at:

`http://127.0.0.1:5000`

## 📊 Signal Analysis

NeuroTrack currently extracts the following EMG signal features:

- Root Mean Square (RMS)
- Mean Absolute Value (MAV)
- Peak Amplitude
- Standard Deviation
- Dominant Frequency
- Bispectrum Magnitude

A synthetic EMG dataset is included for testing the analysis workflow.

## 🔬 Current Project Scope

The current implementation is a functional software prototype supporting CSV-based signal analysis and visualization.

Future development includes:

- Multichannel EMG signal processing
- Machine learning-based muscle activity classification
- Integration with real-time EMG acquisition hardware
- Advanced signal feature analysis
- Improved analysis and reporting capabilities

**Note:** This project is intended for signal analysis and research exploration. It is not a clinically validated diagnostic system.

## 👩‍💻 Author

**Nandhana Varsha**

GitHub: [nandhanavarshasivasubramaniyan](https://github.com/nandhanavarshasivasubramaniyan)

---

⭐ If you find this project interesting, feel free to explore the repository!
