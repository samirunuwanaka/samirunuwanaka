#include "gitmodules_manager.hpp"
#include <fstream>
#include <sstream>
#include <iostream>

namespace PortfolioPilot {

bool GitmodulesManager::loadFromFile(const std::string& filepath) {
    std::ifstream file(filepath);
    if (!file.is_open()) return false;

    submodules_.clear();
    std::string line;
    SubmoduleEntry currentEntry;
    bool inSection = false;

    while (std::getline(file, line)) {
        if (line.find("[submodule") != std::string::npos) {
            if (inSection) {
                submodules_.push_back(currentEntry);
                currentEntry = SubmoduleEntry();
            }
            inSection = true;
            size_t start = line.find("\"") + 1;
            size_t end = line.rfind("\"");
            if (start != std::string::npos && end != std::string::npos && end > start) {
                currentEntry.name = line.substr(start, end - start);
            }
        } else if (inSection) {
            size_t eqPos = line.find('=');
            if (eqPos != std::string::npos) {
                std::string key = line.substr(0, eqPos);
                std::string val = line.substr(eqPos + 1);
                
                // trim spaces/tabs
                key.erase(0, key.find_first_not_of(" \t"));
                key.erase(key.find_last_not_of(" \t") + 1);
                val.erase(0, val.find_first_not_of(" \t"));
                val.erase(val.find_last_not_of(" \t") + 1);

                if (key == "path") currentEntry.path = val;
                else if (key == "url") currentEntry.url = val;
                else if (key == "branch") currentEntry.branch = val;
                else if (key == "category") currentEntry.category = val;
            }
        }
    }
    if (inSection) {
        submodules_.push_back(currentEntry);
    }
    return true;
}

void GitmodulesManager::addOrUpdateSubmodule(const SubmoduleEntry& entry) {
    for (auto& sub : submodules_) {
        if (sub.name == entry.name) {
            sub = entry;
            return;
        }
    }
    submodules_.push_back(entry);
}

std::string GitmodulesManager::generateGitmodulesContent() const {
    std::ostringstream ss;
    ss << "# PortfolioPilot AI Generated .gitmodules File\n\n";

    for (const auto& sub : submodules_) {
        ss << "[submodule \"" << sub.path << "\"]\n";
        ss << "\tpath = " << sub.path << "\n";
        ss << "\turl = " << sub.url << "\n";
        if (!sub.branch.empty()) ss << "\tbranch = " << sub.branch << "\n";
        if (!sub.category.empty()) ss << "\tcategory = " << sub.category << "\n";
        ss << "\n";
    }

    return ss.str();
}

bool GitmodulesManager::saveToFile(const std::string& filepath) const {
    std::ofstream file(filepath);
    if (!file.is_open()) return false;
    file << generateGitmodulesContent();
    return true;
}

} // namespace PortfolioPilot
