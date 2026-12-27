
import numpy as np
from signal_analysis import analyze_emg

# Generate a test EMG-like signal
fs = 1000
time = np.arange(2000) / fs

signal = (
    0.5 * np.sin(2 * np.pi * 50 * time)
    + 0.2 * np.sin(2 * np.pi * 100 * time)
    + 0.1 * np.random.randn(len(time))
)

result = analyze_emg(signal, fs)

print("EMG ANALYSIS RESULTS")
print("--------------------")

for key, value in result.items():
    if key != "bispectrum":
        print(f"{key}: {value}")

print("Bispectrum matrix size:",
      len(result["bispectrum"]), "x",
      len(result["bispectrum"][0]))
