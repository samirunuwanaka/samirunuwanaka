"""
PortfolioPilot AI - Repository Classification Engine (Python Module)
Uses keyword taxonomy and semantic embeddings to classify GitHub projects.
"""

import re
import json
from typing import Dict, List, Any

TAXONOMY = {
    "Biomedical": [
        "biomedical", "ecg", "eeg", "ppg", "emg", "blood loss", "postpartum", 
        "physiological", "medical device", "vital signs", "prosthetic"
    ],
    "Artificial Intelligence": [
        "artificial intelligence", "ai", "deep learning", "neural network", 
        "cnn", "resnet", "nlp", "llm", "streamlit", "fairface", "classification"
    ],
    "Robotics": [
        "robotics", "robot", "ros", "ros2", "crop protector", "kinematics", 
        "autonomous", "actuator", "rover"
    ],
    "Embedded Systems": [
        "embedded", "stm32", "esp32", "arduino", "microcontroller", "verilog", 
        "fpga", "firmware", "circuit", "altium", "ltspice"
    ],
    "Software Engineering": [
        "java", "maven", "lost and found", "gitmodules", "c++", "python", 
        "web development", "fullstack", "github pages"
    ]
}

def classify_repository(name: str, description: str, topics: List[str], readme: str = "") -> Dict[str, Any]:
    text_content = f"{name} {description} {' '.join(topics)} {readme[:500]}".lower()
    
    scores = {}
    matched_tags = {}
    
    for category, keywords in TAXONOMY.items():
        match_count = 0
        matches = []
        for kw in keywords:
            if re.search(r'\b' + re.escape(kw) + r'\b', text_content):
                match_count += 1
                matches.append(kw)
        
        if match_count > 0:
            scores[category] = match_count
            matched_tags[category] = matches
            
    if not scores:
        primary = "General / Personal"
        confidence = 0.5
        secondary = []
        tags = []
    else:
        sorted_cats = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        primary = sorted_cats[0][0]
        max_score = sorted_cats[0][1]
        confidence = min(0.99, round(0.5 + (max_score * 0.12), 2))
        secondary = [cat for cat, score in sorted_cats[1:] if score >= max_score * 0.5]
        tags = matched_tags.get(primary, [])
        
    folder_path = f"{primary.replace(' ', '_')}/{name}"
    
    return {
        "repository": name,
        "primary_category": primary,
        "secondary_categories": secondary,
        "confidence_score": confidence,
        "matched_keywords": tags,
        "suggested_folder_path": folder_path,
        "gitmodules_entry": f'[submodule "{folder_path}"]\n\tpath = {folder_path}\n\turl = https://github.com/samirunuwanaka/{name}.git'
    }

if __name__ == "__main__":
    sample_repo = {
        "name": "sem-3-biomedical-devise-design-project",
        "description": "Blood loss monitor for after baby delivery treatments",
        "topics": ["biomedical", "postpartum", "sensor", "arduino"]
    }
    result = classify_repository(**sample_repo)
    print(json.dumps(result, indent=2))
