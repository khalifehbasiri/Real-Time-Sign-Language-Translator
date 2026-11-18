# Real-Time Sign Language Translator

An AI-powered web application that translates ASL hand signs into text in real time using MediaPipe hand landmarks and a TensorFlow Lite classifier.

## Highlights

- Real-time webcam inference with MediaPipe hand landmark tracking
- Landmark-based TensorFlow/TFLite model (`63` features per frame: `21` points × `x,y,z`)
- React frontend with live camera visualization and translation console
- Flask backend API serving predictions and confidence scores

## Tech Stack

- **Frontend:** React, Axios, MediaPipe Hands
- **Backend:** Flask, TensorFlow Lite/LiteRT, NumPy
- **ML/Data:** MediaPipe Hand Landmarker, scikit-learn

## Architecture

```mermaid
flowchart LR
    A[Webcam Feed] --> B[MediaPipe Hands]
    B --> C[21 Landmarks x,y,z]
    C --> D[React API Client]
    D --> E[Flask /predict]
    E --> F[TFLite Landmark Model]
    F --> G[Prediction + Confidence]
    G --> H[Translation Console UI]
```

## Repository Structure

```text
.
├─ frontend/
│  ├─ src/
│  │  ├─ components/HandTracking.js
│  │  ├─ services/api.js
│  │  ├─ App.js
│  │  └─ App.css
│  └─ package.json
├─ sign-language-alphabet/
│  ├─ app.py
│  ├─ convert_to_tflite.py
│  ├─ extract_landmarks.py
│  ├─ train_landmark_model.py
│  ├─ requirements.txt
│  ├─ requirements-training.txt
│  ├─ vercel.json
│  └─ Dockerfile
└─ README.md
```

## Local Setup

### 1) Backend

```bash
cd sign-language-alphabet
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on `http://127.0.0.1:5000`.

### 2) Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:3000`.

## Vercel Deployment

Deploy `sign-language-alphabet` as a Flask project on Vercel. Vercel uses Python
3.12 and installs the inference dependencies from `requirements.txt`. Include
`landmark_model.tflite` and `label_map.json` with the backend.

After deploying the backend, check `GET /healthz` and send a sample to
`POST /predict`. Set `REACT_APP_API_URL` to the backend's Vercel URL in the
frontend project and redeploy the frontend to apply it. The backend accepts
requests from the production frontend and localhost. Set `ALLOWED_ORIGINS` to
a comma-separated list if deploying the frontend to additional domains.

## Model Training

Training scripts are included in `sign-language-alphabet/extract_landmarks.py` and
`sign-language-alphabet/train_landmark_model.py`.
Install `requirements-training.txt` for training and model conversion.

## Model Conversion

The trained Keras model (`landmark_model.h5`) is converted once into a smaller
TensorFlow Lite model for production inference:

```bash
cd sign-language-alphabet
python convert_to_tflite.py
```

Commit or deploy the generated `landmark_model.tflite` with the backend.

## API

### `POST /predict`

Request body:

```json
{
  "keypoints": [0.12, 0.34, -0.02, "... total 63 values ..."]
}
```

Response:

```json
{
  "prediction": "A",
  "confidence": 0.98
}
```

## Known Limitations & Roadmap

This project is an actively evolving demo. Current known limitations:

- **Static alphabet dataset:** The classifier is trained on a static ASL alphabet image dataset, so accuracy varies for visually similar letters (e.g., `M`/`N`/`S`/`T`) and for hand positions, distances, or lighting that differ from the training data.
- **No motion-based letters:** Signs that require movement (`J`, `Z`) are not supported, since classification uses single-frame landmarks rather than a temporal sequence.
- **Single-hand, single-frame inference:** One hand is tracked per frame with no temporal smoothing, so predictions can flicker between similar classes.
- **Confidence gating:** The frontend withholds predictions below a confidence threshold (default `0.70`) to avoid surfacing weak guesses; very ambiguous signs may therefore show `-`.

Planned improvements:

- Mirror-augmented training (negate the x-axis of each normalized sample) so the model is fully hand-agnostic without relying on client-side mirroring.
- A temporal model (LSTM/GRU or sliding-window) to support dynamic, motion-based signs.
- Larger and more diverse training data (lighting, skin tone, camera angle) to improve real-world robustness.
- Per-class confidence thresholds and temporal smoothing to stabilize live predictions.

## Author

- Khalifeh Basiri  
- Website: [https://kbasiri.com](https://kbasiri.com)
