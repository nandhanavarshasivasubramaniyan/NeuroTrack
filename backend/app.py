
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import sys
from pathlib import Path
from io import BytesIO

app = Flask(__name__)
CORS(app)

# Connect the ML engine
project_root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(project_root / "ml-engine"))

from signal_analysis import analyze_emg


@app.route("/")
def home():
    return jsonify({
        "project": "NeuroTrack",
        "message": "EMG Analysis Backend is running"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "Backend connected successfully"
    })


@app.route("/api/analyze", methods=["POST"])
def analyze():

    try:
        if "file" not in request.files:
            return jsonify({"error": "Upload an EMG CSV file"}), 400

        file = request.files["file"]

        sampling_rate = float(
            request.form.get("sampling_rate", 1000)
        )

        if sampling_rate <= 0:
            return jsonify({"error": "Invalid sampling rate"}), 400

        if not file.filename.lower().endswith(".csv"):
            return jsonify({"error": "Please upload a CSV file"}), 400

        df = pd.read_csv(
            BytesIO(file.read()),
            header=None
        )

        numeric_df = df.apply(pd.to_numeric, errors="coerce")

        if numeric_df.empty:
            return jsonify({"error": "No signal data found"}), 400

        signal = numeric_df.iloc[:, 0].dropna().to_numpy()

        if len(signal) < 32:
            return jsonify({"error": "At least 32 samples required"}), 400

        if not np.all(np.isfinite(signal)):
            return jsonify({"error": "Invalid signal values"}), 400

        result = analyze_emg(signal, sampling_rate)

        waveform = [
            {
                "time": round(i / sampling_rate, 5),
                "amplitude": round(float(value), 6)
            }
            for i, value in enumerate(signal[:1000])
        ]

        return jsonify({
            "status": "success",
            "filename": file.filename,
            "samples": len(signal),
            "sampling_rate": sampling_rate,
            "features": {
                "rms": round(result["rms"], 6),
                "mav": round(result["mav"], 6),
                "peak": round(result["peak"], 6),
                "standard_deviation": round(
                    result["standard_deviation"], 6
                ),
                "dominant_frequency": round(
                    result["dominant_frequency"], 3
                )
            },
            "waveform": waveform,
            "bispectrum": result["bispectrum"],
            "classification": "Not configured"
        })

    except Exception as error:
        return jsonify({"error": str(error)}), 400


if __name__ == "__main__":
    app.run(debug=True, port=5000)
