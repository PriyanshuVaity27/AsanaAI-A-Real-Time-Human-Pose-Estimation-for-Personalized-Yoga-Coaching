from flask import Flask, request, jsonify
from flask_cors import CORS
from setup_pose_model import YogaPoseDetector

app = Flask(__name__)
CORS(app)

# Load detector once at startup
detector = YogaPoseDetector()

@app.route("/predict", methods=["POST"])
def predict_pose():
    data = request.json
    landmarks = data.get("landmarks")

    if not landmarks:
        return jsonify({"error": "No landmarks provided"}), 400

    result = detector.classify_pose(landmarks)
    return jsonify(result)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)  # 🚨 use 5001 to avoid conflict with Node
