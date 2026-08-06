/**
 * PortfolioPilot AI & Samiru Nuwanaka Portfolio Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Projects Data Definition (Rich details aligned with README & CV)
    // ----------------------------------------------------------------------
    const projectsData = [
        {
            id: 'portfoliopilot',
            title: 'PortfolioPilot AI',
            category: 'Open Source',
            categorySlug: 'opensource',
            year: '2026',
            healthScore: 99,
            stars: 42,
            forks: 12,
            description: 'Intelligent GitHub portfolio generator & C++ repository management system. Automatically classifies repos, generates .gitmodules hierarchies, and builds GitHub Pages websites.',
            fullSpec: `
                <h3>Overview</h3>
                <p>PortfolioPilot AI continuously monitors GitHub repositories and automatically classifies them into structured folders like Biomedical, Robotics, AI/ML, and Embedded Systems. Powered by C++17 gitmodule management and Python AI classification.</p>
                <h4>Core Capabilities</h4>
                <ul>
                    <li>C++17 Gitmodule Manager parsing and updating <code>.gitmodules</code> dynamically.</li>
                    <li>Rule-based and NLP topic extraction engine.</li>
                    <li>Automated repository health checks and document generation.</li>
                </ul>
            `,
            tech: ['C++17', 'Python', 'libgit2', 'GitHub REST API', 'HTML/CSS/JS'],
            repoUrl: 'https://github.com/samirunuwanaka/Portfolio',
            folderPath: 'Open_Source/PortfolioPilot-AI'
        },
        {
            id: 'postpartum-blood-monitor',
            title: 'Postpartum Blood Loss Monitor',
            category: 'Biomedical',
            categorySlug: 'biomedical',
            year: '2025',
            healthScore: 98,
            stars: 28,
            forks: 5,
            description: 'Low-cost biomedical sensor system for real-time monitoring of blood loss during postpartum delivery treatments to prevent maternal hemorrhage risks.',
            fullSpec: `
                <h3>Biomedical Innovation</h3>
                <p>Developed at University of Moratuwa for post-delivery physiological monitoring. Uses calibrated load cell sensors and microcontrollers with custom signal filtering to detect early risk thresholds.</p>
                <h4>Specifications</h4>
                <ul>
                    <li>Sensor: High-accuracy gravimetric load cell with differential amplification.</li>
                    <li>Signal Processing: Analog bandpass filtering + noise rejection algorithm.</li>
                    <li>Interfacing: Real-time display & warning alarm trigger.</li>
                </ul>
            `,
            tech: ['Biomedical Sensors', 'C++', 'Arduino', 'LTspice', 'Signal Processing'],
            repoUrl: 'https://github.com/samirunuwanaka/sem-3-biomedical-devise-design-project',
            folderPath: 'Biomedical/postpartum-blood-monitor'
        },
        {
            id: 'fairface-cnn',
            title: 'FairFace Age Prediction System',
            category: 'Artificial Intelligence',
            categorySlug: 'ai',
            year: '2026',
            healthScore: 95,
            stars: 19,
            forks: 4,
            description: 'Deep Learning CNN model trained on the FairFace database to predict human age and demographic attributes, deployed via Streamlit interactive dashboard.',
            fullSpec: `
                <h3>AI & Computer Vision</h3>
                <p>Developed under IJSE CAME & CMJD programs. Uses Convolutional Neural Networks (ResNet architecture) trained for facial feature extraction and age regressive prediction.</p>
                <h4>Key Features</h4>
                <ul>
                    <li>Streamlit web application for real-time image upload and age classification.</li>
                    <li>Pre-processed image normalization and bounding box facial alignment.</li>
                </ul>
            `,
            tech: ['Python', 'CNN', 'Streamlit', 'OpenCV', 'PyTorch'],
            repoUrl: 'https://github.com/samirunuwanaka/CAME_Projects',
            folderPath: 'Artificial_Intelligence/FairFace-CNN'
        },
        {
            id: 'lost-found-system',
            title: 'University Lost & Found System',
            category: 'Software Engineering',
            categorySlug: 'software',
            year: '2026',
            healthScore: 96,
            stars: 15,
            forks: 3,
            description: 'Maven-based Lost & Found management software for University of Moratuwa premises to enable efficient item reporting, tracking, and owner verification.',
            fullSpec: `
                <h3>Enterprise Software Architecture</h3>
                <p>Multi-tier Java system featuring OOP principles, relational database management, item categorization, matching algorithm, and secure access role control.</p>
            `,
            tech: ['Java', 'Maven', 'MySQL', 'OOP', 'JavaFX'],
            repoUrl: 'https://github.com/samirunuwanaka/Lost-Found-System',
            folderPath: 'Desktop_Applications/Lost-Found-System'
        },
        {
            id: 'crop-protector-robot',
            title: 'Crop Protector Autonomous Robot',
            category: 'Robotics',
            categorySlug: 'robotics',
            year: '2025',
            healthScore: 97,
            stars: 31,
            forks: 8,
            description: 'Autonomous agricultural field protection robot equipped with computer vision for crop health sensing, obstacle avoidance, and targeted pest control.',
            fullSpec: `
                <h3>Robotics & Automation</h3>
                <p>Combines mechanical design, embedded motor control, and vision-guided navigation for agricultural environmental protection.</p>
            `,
            tech: ['Robotics', 'ROS2', 'ESP32', 'Computer Vision', 'SolidWorks'],
            repoUrl: 'https://github.com/samirunuwanaka/',
            folderPath: 'Robotics/Crop-Protector-Robot'
        },
        {
            id: 'ecg-denoising-engine',
            title: 'ECG Physiological Signal Processing Engine',
            category: 'Biomedical',
            categorySlug: 'biomedical',
            year: '2024',
            healthScore: 94,
            stars: 22,
            forks: 6,
            description: 'MATLAB algorithm suite for baseline wander removal, QRS complex detection, and noise suppression in electrocardiogram (ECG) signals.',
            fullSpec: `
                <h3>Signal Processing</h3>
                <p>Implemented wavelet transform and FIR digital filters to cleanse high-frequency artifact noise from clinical ECG physiological recordings.</p>
            `,
            tech: ['MATLAB', 'Signal Processing', 'ECG', 'Simulink', 'Algorithms'],
            repoUrl: 'https://github.com/samirunuwanaka/',
            folderPath: 'Biomedical/ECG-Signal-Engine'
        }
    ];

    // ----------------------------------------------------------------------
    // 2. Code Tab Switching Logic
    // ----------------------------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const codePanels = document.querySelectorAll('.code-content-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            codePanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-tab');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------------------------
    // 3. AI Categorization Sandbox Engine Simulation
    // ----------------------------------------------------------------------
    const repoNameInput = document.getElementById('sandbox-name');
    const repoDescInput = document.getElementById('sandbox-desc');
    const repoLangInput = document.getElementById('sandbox-lang');
    const repoTopicsInput = document.getElementById('sandbox-topics');
    const runBtn = document.getElementById('sandbox-run-btn');

    // Output fields
    const outCat = document.getElementById('out-cat');
    const outConf = document.getElementById('out-conf');
    const outKeywords = document.getElementById('out-keywords');
    const outFolder = document.getElementById('out-folder');
    const outGitmodules = document.getElementById('out-gitmodules');

    function simulateCategorization() {
        const name = (repoNameInput.value || 'my-project').trim();
        const desc = (repoDescInput.value || '').toLowerCase();
        const lang = (repoLangInput.value || '').toLowerCase();
        const topics = (repoTopicsInput.value || '').toLowerCase();
        const fullText = `${name.toLowerCase()} ${desc} ${lang} ${topics}`;

        // Taxonomy rules
        let primaryCat = 'General / Open Source';
        let matched = [];
        let score = 0;

        if (fullText.includes('biomedical') || fullText.includes('blood') || fullText.includes('ecg') || fullText.includes('medical') || fullText.includes('postpartum') || fullText.includes('patient')) {
            primaryCat = 'Biomedical & Healthcare';
            matched = ['biomedical', 'patient', 'medical', 'vital signs'];
            score = 0.98;
        } else if (fullText.includes('cnn') || fullText.includes('age') || fullText.includes('ai') || fullText.includes('fairface') || fullText.includes('learning') || fullText.includes('model') || fullText.includes('vision')) {
            primaryCat = 'Artificial Intelligence & ML';
            matched = ['ai', 'cnn', 'deep learning', 'computer vision'];
            score = 0.96;
        } else if (fullText.includes('robot') || fullText.includes('crop') || fullText.includes('ros') || fullText.includes('autonomous') || fullText.includes('motor')) {
            primaryCat = 'Robotics & Automation';
            matched = ['robotics', 'autonomous', 'ros2', 'sensor'];
            score = 0.97;
        } else if (fullText.includes('java') || fullText.includes('lost') || fullText.includes('maven') || fullText.includes('desktop') || fullText.includes('system')) {
            primaryCat = 'Software Engineering';
            matched = ['java', 'maven', 'system', 'oop'];
            score = 0.95;
        } else if (fullText.includes('c++') || fullText.includes('gitmodules') || fullText.includes('portfolio') || fullText.includes('cli')) {
            primaryCat = 'Open Source Libraries';
            matched = ['c++', 'gitmodules', 'cli', 'automation'];
            score = 0.99;
        } else {
            primaryCat = 'Embedded Systems';
            matched = ['embedded', 'microcontroller', 'c++'];
            score = 0.85;
        }

        const formattedFolder = `${primaryCat.replace(/ /g, '_')}/${name}`;

        // Populate outputs with smooth updates
        outCat.textContent = primaryCat;
        outConf.textContent = `${(score * 100).toFixed(0)}%`;
        outKeywords.textContent = matched.join(', ');
        outFolder.textContent = formattedFolder;
        outGitmodules.textContent = `[submodule "${formattedFolder}"]\n\tpath = ${formattedFolder}\n\turl = https://github.com/samirunuwanaka/${name}.git\n\tcategory = ${primaryCat}`;
    }

    if (runBtn) {
        runBtn.addEventListener('click', simulateCategorization);
    }

    // Preset button handlers
    const presets = document.querySelectorAll('.preset-chip');
    presets.forEach(preset => {
        preset.addEventListener('click', () => {
            const pType = preset.getAttribute('data-preset');
            if (pType === 'postpartum') {
                repoNameInput.value = 'postpartum-blood-monitor';
                repoDescInput.value = 'Blood loss monitor for after baby delivery treatments using biomedical sensors';
                repoLangInput.value = 'C++';
                repoTopicsInput.value = 'biomedical, sensors, postpartum, arduino';
            } else if (pType === 'fairface') {
                repoNameInput.value = 'fairface-age-classifier';
                repoDescInput.value = 'CNN based age prediction model using FairFace database and Streamlit interface';
                repoLangInput.value = 'Python';
                repoTopicsInput.value = 'ai, deep-learning, cnn, computer-vision';
            } else if (pType === 'crop') {
                repoNameInput.value = 'crop-protector-robot';
                repoDescInput.value = 'Autonomous agricultural crop protector robot with ROS2 navigation';
                repoLangInput.value = 'C++';
                repoTopicsInput.value = 'robotics, ros2, embedded, agriculture';
            } else if (pType === 'lost') {
                repoNameInput.value = 'lost-and-found-system';
                repoDescInput.value = 'Maven-based Lost & Found System for University of Moratuwa premises';
                repoLangInput.value = 'Java';
                repoTopicsInput.value = 'java, maven, software-engineering, desktop';
            }
            simulateCategorization();
        });
    });

    // Initial simulation run
    simulateCategorization();

    // ----------------------------------------------------------------------
    // 4. Projects Rendering & Filter Engine
    // ----------------------------------------------------------------------
    const projectsGrid = document.getElementById('projects-grid');
    const categoryPills = document.querySelectorAll('.pill-btn');
    const searchInput = document.getElementById('search-input');

    let currentCategory = 'all';
    let searchQuery = '';

    function renderProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';

        const filtered = projectsData.filter(p => {
            const matchesCat = (currentCategory === 'all') || (p.categorySlug === currentCategory);
            const matchesSearch = searchQuery === '' || 
                p.title.toLowerCase().includes(searchQuery) ||
                p.description.toLowerCase().includes(searchQuery) ||
                p.tech.some(t => t.toLowerCase().includes(searchQuery));
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            projectsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
                    <p style="font-size: 1.2rem;">No matching projects found.</p>
                    <p style="font-size: 0.9rem;">Try adjusting your category filter or search keywords.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <div>
                    <div class="card-top">
                        <span class="card-cat-badge">${p.category}</span>
                        <span class="card-health">🟢 ${p.healthScore}% Health</span>
                    </div>
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-desc">${p.description}</p>
                    <div class="tech-tags">
                        ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="card-footer">
                    <div class="card-stats">
                        <span>⭐ ${p.stars}</span>
                        <span>🍴 ${p.forks}</span>
                        <span>📅 ${p.year}</span>
                    </div>
                    <button class="btn btn-outline detail-btn" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" data-id="${p.id}">
                        Details & Spec
                    </button>
                </div>
            `;
            projectsGrid.appendChild(card);
        });

        // Add event listeners to detail buttons
        document.querySelectorAll('.detail-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                openProjectModal(id);
            });
        });
    }

    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            categoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentCategory = pill.getAttribute('data-category');
            renderProjects();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderProjects();
        });
    }

    renderProjects();

    // ----------------------------------------------------------------------
    // 5. Modal Logic
    // ----------------------------------------------------------------------
    const modalOverlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    function openProjectModal(id) {
        const project = projectsData.find(p => p.id === id);
        if (!project || !modalOverlay) return;

        modalTitle.textContent = project.title;
        modalBody.innerHTML = `
            <div style="margin-bottom: 1rem; display: flex; gap: 0.5rem; align-items: center;">
                <span class="card-cat-badge">${project.category}</span>
                <span class="card-health">Folder: <code>${project.folderPath}</code></span>
            </div>
            ${project.fullSpec}
            <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
                <a href="${project.repoUrl}" target="_blank" class="btn btn-primary">
                    View on GitHub
                </a>
            </div>
        `;
        modalOverlay.classList.add('active');
    }

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 6. Theme Toggle Logic
    // ----------------------------------------------------------------------
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeBtn.textContent = newTheme === 'light' ? '🌙' : '☀️';
    });
});
