#ifndef GITMODULES_MANAGER_HPP
#define GITMODULES_MANAGER_HPP

#include <string>
#include <vector>
#include <map>

namespace PortfolioPilot {

struct SubmoduleEntry {
    std::string name;
    std::string path;
    std::string url;
    std::string category;
    std::string branch;
};

class GitmodulesManager {
public:
    GitmodulesManager() = default;

    bool loadFromFile(const std::string& filepath);
    bool saveToFile(const std::string& filepath) const;

    void addOrUpdateSubmodule(const SubmoduleEntry& entry);
    void categorizeSubmodules(const std::map<std::string, std::string>& repoToCategoryMap);

    std::string generateGitmodulesContent() const;
    const std::vector<SubmoduleEntry>& getSubmodules() const { return submodules_; }

private:
    std::vector<SubmoduleEntry> submodules_;
};

} // namespace PortfolioPilot

#endif // GITMODULES_MANAGER_HPP
