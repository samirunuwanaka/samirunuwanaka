#ifndef CATEGORY_ENGINE_HPP
#define CATEGORY_ENGINE_HPP

#include <string>
#include <vector>
#include <unordered_map>
#include <set>

namespace PortfolioPilot {

enum class CategoryConfidence {
    LOW,
    MEDIUM,
    HIGH,
    EXACT_MATCH
};

struct ClassificationResult {
    std::string primaryCategory;
    std::vector<std::string> secondaryCategories;
    double confidenceScore; // 0.0 to 1.0
    std::vector<std::string> matchedKeywords;
    std::string suggestedFolderPath;
};

struct RepositoryInfo {
    std::string name;
    std::string description;
    std::string readmeContent;
    std::string primaryLanguage;
    std::vector<std::string> topics;
    std::vector<std::string> languages;
};

class CategoryEngine {
public:
    CategoryEngine();
    
    // Core API methods
    void loadCategoryRules(const std::string& configJsonPath = "");
    ClassificationResult classify(const RepositoryInfo& repo) const;
    std::string getFolderPath(const std::string& category, const std::string& repoName) const;
    
    // Rule configuration
    void addCategoryRule(const std::string& category, const std::vector<std::string>& keywords, double weight = 1.0);

private:
    std::unordered_map<std::string, std::vector<std::string>> categoryKeywords_;
    std::unordered_map<std::string, double> categoryWeights_;
    
    void initializeDefaultRules();
    double calculateCategoryScore(const std::string& category, const RepositoryInfo& repo, std::vector<std::string>& matched) const;
};

} // namespace PortfolioPilot

#endif // CATEGORY_ENGINE_HPP
