#include "category_engine.hpp"
#include <algorithm>
#include <cctype>
#include <sstream>
#include <iostream>

namespace PortfolioPilot {

static std::string toLower(std::string s) {
    std::transform(s.begin(), s.end(), s.begin(), [](unsigned char c) { return std::tolower(c); });
    return s;
}

CategoryEngine::CategoryEngine() {
    initializeDefaultRules();
}

void CategoryEngine::initializeDefaultRules() {
    // Biomedical & Healthcare
    addCategoryRule("Biomedical", {"biomedical", "ecg", "eeg", "ppg", "emg", "heart", "postpartum", "blood loss", "patient", "medical", "vital signs", "clinical", "prosthetics"}, 1.5);
    addCategoryRule("Healthcare", {"healthcare", "medical", "health", "hospital", "patient", "disease", "diagnosis", "telemedicine"}, 1.2);
    
    // Artificial Intelligence & Machine Learning
    addCategoryRule("Artificial Intelligence", {"ai", "artificial intelligence", "neural network", "deep learning", "nlp", "llm", "agent", "classification", "prediction"}, 1.4);
    addCategoryRule("Machine Learning", {"machine learning", "ml", "cnn", "resnet", "scikit-learn", "tensorflow", "pytorch", "streamlit", "fairface", "training"}, 1.4);
    addCategoryRule("Computer Vision", {"computer vision", "opencv", "cnn", "image processing", "face recognition", "object detection", "yolo", "fairface"}, 1.4);

    // Robotics & Embedded Systems
    addCategoryRule("Robotics", {"robotics", "robot", "ros", "ros2", "kinematics", "motor", "actuator", "drone", "crop protector", "autonomous"}, 1.5);
    addCategoryRule("Embedded Systems", {"embedded", "stm32", "esp32", "arduino", "microcontroller", "firmware", "verilog", "fpga", "rtos", "sensor", "ltspice"}, 1.3);
    addCategoryRule("IoT", {"iot", "internet of things", "esp8266", "mqtt", "sensor network", "smart home", "wireless sensor"}, 1.3);

    // Agriculture & Automation
    addCategoryRule("Agriculture", {"agriculture", "crop", "pest", "farming", "crop protector", "field", "soil"}, 1.4);
    addCategoryRule("Automation", {"automation", "plc", "scada", "control loop", "pid", "automated", "scheduler"}, 1.2);

    // Software Engineering & Web
    addCategoryRule("Desktop Applications", {"java", "swing", "javafx", "maven", "desktop", "lost and found", "gui"}, 1.1);
    addCategoryRule("Open Source", {"open source", "library", "utility", "cli", "tool", "framework", "gitmodules", "portfoliopilot"}, 1.0);
}

void CategoryEngine::addCategoryRule(const std::string& category, const std::vector<std::string>& keywords, double weight) {
    categoryKeywords_[category] = keywords;
    categoryWeights_[category] = weight;
}

double CategoryEngine::calculateCategoryScore(const std::string& category, const RepositoryInfo& repo, std::vector<std::string>& matched) const {
    auto it = categoryKeywords_.find(category);
    if (it == categoryKeywords_.end()) return 0.0;

    const auto& keywords = it->second;
    double weight = categoryWeights_.at(category);
    double score = 0.0;

    std::string textToSearch = toLower(repo.name + " " + repo.description + " " + repo.readmeContent);
    
    // Search topics (highest priority)
    for (const auto& topic : repo.topics) {
        std::string lowerTopic = toLower(topic);
        for (const auto& kw : keywords) {
            if (lowerTopic.find(kw) != std::string::npos) {
                score += 3.0;
                matched.push_back(kw + " (topic)");
            }
        }
    }

    // Search repo name & description
    for (const auto& kw : keywords) {
        if (textToSearch.find(kw) != std::string::npos) {
            score += 1.5;
            matched.push_back(kw);
        }
    }

    return score * weight;
}

ClassificationResult CategoryEngine::classify(const RepositoryInfo& repo) const {
    ClassificationResult result;
    std::unordered_map<std::string, double> categoryScores;
    std::unordered_map<std::string, std::vector<std::string>> categoryMatches;

    double maxScore = 0.0;
    std::string bestCategory = "General / Personal";

    for (const auto& pair : categoryKeywords_) {
        const std::string& category = pair.first;
        std::vector<std::string> matched;
        double score = calculateCategoryScore(category, repo, matched);
        
        if (score > 0.0) {
            categoryScores[category] = score;
            categoryMatches[category] = matched;

            if (score > maxScore) {
                maxScore = score;
                bestCategory = category;
            }
        }
    }

    result.primaryCategory = bestCategory;
    result.confidenceScore = std::min(1.0, maxScore / 10.0);
    
    if (categoryMatches.count(bestCategory)) {
        result.matchedKeywords = categoryMatches.at(bestCategory);
    }

    // Collect secondary categories
    for (const auto& pair : categoryScores) {
        if (pair.first != bestCategory && pair.second >= maxScore * 0.4) {
            result.secondaryCategories.push_back(pair.first);
        }
    }

    result.suggestedFolderPath = getFolderPath(result.primaryCategory, repo.name);
    return result;
}

std::string CategoryEngine::getFolderPath(const std::string& category, const std::string& repoName) const {
    std::string folder = category;
    std::replace(folder.begin(), folder.end(), ' ', '_');
    return folder + "/" + repoName;
}

} // namespace PortfolioPilot
