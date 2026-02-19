"""
Setup script for yoga pose recognition model using MediaPipe and TensorFlow
This script demonstrates the ML pipeline for pose detection and classification
"""

import numpy as np
import cv2
import mediapipe as mp
import json
from typing import Dict, List, Tuple, Optional
import math

class YogaPoseDetector:
    def __init__(self):
        """Initialize the yoga pose detector with MediaPipe"""
        self.mp_pose = mp.solutions.pose
        self.mp_drawing = mp.solutions.drawing_utils
        self.pose = self.mp_pose.Pose(
            static_image_mode=False,
            model_complexity=1,
            enable_segmentation=False,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5
        )
        
        # Define yoga poses with key landmark relationships
        self.pose_definitions = {
            "mountain_pose": {
                "name": "Mountain Pose",
                "key_angles": {
                    "spine_straight": {"joints": [11, 23, 25], "target": 180, "tolerance": 15},
                    "arms_down": {"joints": [11, 13, 15], "target": 180, "tolerance": 20}
                },
                "alignment_checks": ["feet_parallel", "shoulders_level", "spine_straight"]
            },
            "warrior_1": {
                "name": "Warrior I",
                "key_angles": {
                    "front_knee": {"joints": [23, 25, 27], "target": 90, "tolerance": 15},
                    "back_leg": {"joints": [24, 26, 28], "target": 180, "tolerance": 10},
                    "arms_up": {"joints": [11, 13, 15], "target": 45, "tolerance": 20}
                },
                "alignment_checks": ["front_knee_over_ankle", "back_leg_straight", "hips_square"]
            },
            "downward_dog": {
                "name": "Downward Dog",
                "key_angles": {
                    "hip_angle": {"joints": [11, 23, 25], "target": 90, "tolerance": 20},
                    "shoulder_angle": {"joints": [13, 11, 23], "target": 90, "tolerance": 15}
                },
                "alignment_checks": ["hands_shoulder_width", "spine_straight", "heels_down"]
            },
            "tree_pose": {
                "name": "Tree Pose",
                "key_angles": {
                    "standing_leg": {"joints": [23, 25, 27], "target": 180, "tolerance": 10},
                    "lifted_leg": {"joints": [24, 26, 28], "target": 90, "tolerance": 20}
                },
                "alignment_checks": ["balance_center", "lifted_foot_placement", "spine_straight"]
            },
            "childs_pose": {
                "name": "Child's Pose",
                "key_angles": {
                    "knee_fold": {"joints": [23, 25, 27], "target": 45, "tolerance": 15},
                    "spine_curve": {"joints": [11, 23, 25], "target": 120, "tolerance": 20}
                },
                "alignment_checks": ["knees_together", "arms_extended", "forehead_down"]
            }
        }
    
    def calculate_angle(self, point1: Tuple[float, float], point2: Tuple[float, float], point3: Tuple[float, float]) -> float:
        """Calculate angle between three points"""
        a = np.array(point1)
        b = np.array(point2)
        c = np.array(point3)
        
        radians = np.arctan2(c[1] - b[1], c[0] - b[0]) - np.arctan2(a[1] - b[1], a[0] - b[0])
        angle = np.abs(radians * 180.0 / np.pi)
        
        if angle > 180.0:
            angle = 360 - angle
            
        return angle
    
    def extract_landmarks(self, results) -> Optional[Dict]:
        """Extract pose landmarks from MediaPipe results"""
        if not results.pose_landmarks:
            return None
            
        landmarks = {}
        for idx, landmark in enumerate(results.pose_landmarks.landmark):
            landmarks[idx] = {
                'x': landmark.x,
                'y': landmark.y,
                'z': landmark.z,
                'visibility': landmark.visibility
            }
        return landmarks
    
    def classify_pose(self, landmarks: Dict) -> Dict:
        """Classify the detected pose and provide feedback"""
        if not landmarks:
            return {"pose": "unknown", "confidence": 0.0, "feedback": "No pose detected"}
        
        best_match = {"pose": "unknown", "confidence": 0.0, "feedback": "Pose not recognized"}
        
        for pose_key, pose_def in self.pose_definitions.items():
            confidence = self.calculate_pose_confidence(landmarks, pose_def)
            
            if confidence > best_match["confidence"]:
                feedback = self.generate_feedback(landmarks, pose_def, confidence)
                best_match = {
                    "pose": pose_def["name"],
                    "confidence": confidence,
                    "feedback": feedback,
                    "alignment": self.get_alignment_quality(confidence)
                }
        
        return best_match
    
    def calculate_pose_confidence(self, landmarks: Dict, pose_def: Dict) -> float:
        """Calculate confidence score for a specific pose"""
        total_score = 0.0
        angle_count = 0
        
        for angle_name, angle_info in pose_def["key_angles"].items():
            joints = angle_info["joints"]
            target = angle_info["target"]
            tolerance = angle_info["tolerance"]
            
            # Check if all required landmarks are visible
            if all(landmarks.get(joint, {}).get('visibility', 0) > 0.5 for joint in joints):
                point1 = (landmarks[joints[0]]['x'], landmarks[joints[0]]['y'])
                point2 = (landmarks[joints[1]]['x'], landmarks[joints[1]]['y'])
                point3 = (landmarks[joints[2]]['x'], landmarks[joints[2]]['y'])
                
                actual_angle = self.calculate_angle(point1, point2, point3)
                angle_diff = abs(actual_angle - target)
                
                # Score based on how close the angle is to target
                if angle_diff <= tolerance:
                    score = 1.0 - (angle_diff / tolerance) * 0.3
                else:
                    score = max(0.0, 0.7 - (angle_diff - tolerance) / 50.0)
                
                total_score += score
                angle_count += 1
        
        return total_score / angle_count if angle_count > 0 else 0.0
    
    def generate_feedback(self, landmarks: Dict, pose_def: Dict, confidence: float) -> str:
        """Generate specific feedback for pose improvement"""
        if confidence >= 0.9:
            return "Excellent form! Hold this position and breathe deeply."
        elif confidence >= 0.75:
            return "Good alignment! Focus on your breathing and minor adjustments."
        elif confidence >= 0.6:
            return "Getting there! Check your key alignment points."
        else:
            return "Keep practicing! Focus on the fundamental alignment."
    
    def get_alignment_quality(self, confidence: float) -> str:
        """Get alignment quality based on confidence score"""
        if confidence >= 0.85:
            return "excellent"
        elif confidence >= 0.7:
            return "good"
        elif confidence >= 0.5:
            return "needs-improvement"
        else:
            return "poor"

# Example usage and testing
def test_pose_detector():
    """Test the pose detector with sample data"""
    detector = YogaPoseDetector()
    
    # Simulate landmark data for Mountain Pose
    sample_landmarks = {
        11: {'x': 0.5, 'y': 0.3, 'z': 0.0, 'visibility': 0.9},  # Left shoulder
        12: {'x': 0.6, 'y': 0.3, 'z': 0.0, 'visibility': 0.9},  # Right shoulder
        23: {'x': 0.5, 'y': 0.6, 'z': 0.0, 'visibility': 0.9},  # Left hip
        24: {'x': 0.6, 'y': 0.6, 'z': 0.0, 'visibility': 0.9},  # Right hip
        25: {'x': 0.5, 'y': 0.8, 'z': 0.0, 'visibility': 0.9},  # Left knee
        26: {'x': 0.6, 'y': 0.8, 'z': 0.0, 'visibility': 0.9},  # Right knee
        27: {'x': 0.5, 'y': 1.0, 'z': 0.0, 'visibility': 0.9},  # Left ankle
        28: {'x': 0.6, 'y': 1.0, 'z': 0.0, 'visibility': 0.9},  # Right ankle
        13: {'x': 0.4, 'y': 0.5, 'z': 0.0, 'visibility': 0.9},  # Left elbow
        14: {'x': 0.7, 'y': 0.5, 'z': 0.0, 'visibility': 0.9},  # Right elbow
        15: {'x': 0.4, 'y': 0.7, 'z': 0.0, 'visibility': 0.9},  # Left wrist
        16: {'x': 0.7, 'y': 0.7, 'z': 0.0, 'visibility': 0.9},  # Right wrist
    }
    
    result = detector.classify_pose(sample_landmarks)
    print(f"Detected pose: {result['pose']}")
    print(f"Confidence: {result['confidence']:.2f}")
    print(f"Feedback: {result['feedback']}")
    print(f"Alignment: {result['alignment']}")

if __name__ == "__main__":
    test_pose_detector()
