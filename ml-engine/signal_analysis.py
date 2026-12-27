
import numpy as np
from scipy.signal import welch

def analyze_emg(signal, sampling_rate=1000):

    signal = np.asarray(signal, dtype=float)

    if len(signal) < 32:
        raise ValueError("At least 32 samples are required")

    if not np.all(np.isfinite(signal)):
        raise ValueError("Signal contains invalid values")

    # Remove DC offset
    signal = signal - np.mean(signal)

    # Time-domain features
    rms = np.sqrt(np.mean(signal ** 2))
    mav = np.mean(np.abs(signal))
    peak = np.max(np.abs(signal))
    std = np.std(signal)

    # Frequency-domain analysis
    frequencies, psd = welch(
        signal,
        fs=sampling_rate,
        nperseg=min(256, len(signal))
    )

    dominant_frequency = frequencies[np.argmax(psd)]

    # Bispectrum estimation
    nfft = min(256, len(signal))
    nfft = 2 ** int(np.floor(np.log2(nfft)))

    window = np.hanning(nfft)
    step = max(1, nfft // 2)

    spectra = []

    for start in range(0, len(signal) - nfft + 1, step):
        segment = signal[start:start+nfft]
        spectra.append(np.fft.fft(segment * window))

    bispectrum = np.zeros((32, 32), dtype=complex)

    for spectrum in spectra:
        for k1 in range(32):
            for k2 in range(32):
                k3 = k1 + k2

                if k3 < nfft:
                    bispectrum[k1, k2] += (
                        spectrum[k1] *
                        spectrum[k2] *
                        np.conj(spectrum[k3])
                    )

    if spectra:
        bispectrum /= len(spectra)

    return {
        "rms": float(rms),
        "mav": float(mav),
        "peak": float(peak),
        "standard_deviation": float(std),
        "dominant_frequency": float(dominant_frequency),
        "bispectrum": np.abs(bispectrum).tolist()
    }
