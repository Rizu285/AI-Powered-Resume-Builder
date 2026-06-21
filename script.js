// ===========================
// AI-POWERED RESUME BUILDER
// ===========================

// ===========================
// DATA STRUCTURE & CONSTANTS
// ===========================

const STORAGE_KEY = 'resumeData';
const THEME_KEY = 'resumeTheme';

// AI Suggestions for simulated AI features
const AI_SUGGESTIONS = {
    summaries: [
        "Results-driven professional with proven expertise in developing scalable solutions and leading cross-functional teams.",
        "Innovative problem-solver with strong technical foundation and commitment to excellence in delivering impactful solutions.",
        "Motivated developer focused on creating efficient, user-centric applications while driving continuous improvement.",
        "Strategic thinker with track record of success in implementing best practices and mentoring team members.",
        "Tech-forward professional dedicated to staying current with industry trends and delivering cutting-edge solutions."
    ],
    skills: [
        ["JavaScript", "React", "Node.js", "MongoDB", "Express.js", "REST APIs", "Web Development", "Git"],
        ["Python", "Django", "PostgreSQL", "Machine Learning", "Data Analysis", "Docker", "AWS", "Linux"],
        ["TypeScript", "Vue.js", "SQL", "GraphQL", "Microservices", "CI/CD", "Docker", "Kubernetes"],
        ["Java", "Spring Boot", "MySQL", "Microservices", "JUnit", "Maven", "Git", "AWS"],
        ["Frontend", "React", "CSS3", "JavaScript ES6+", "UI/UX Design", "Responsive Design", "Webpack", "Testing"]
    ],
    projectDescriptions: [
        "Developed full-stack application with responsive design and optimized performance, improving user engagement by 45%.",
        "Architected scalable backend system handling 10k+ concurrent users with 99.9% uptime using modern technologies.",
        "Collaborated with product team to deliver feature-rich application, resulting in 60% increase in user retention.",
        "Implemented comprehensive testing suite and CI/CD pipeline, reducing deployment time by 40%.",
        "Led technical documentation and code review process, improving team productivity and code quality standards."
    ]
};

// Resume Data Model
const resumeData = {
    personal: {
        fullName: '',
        email: '',
        phone: '',
        address: '',
        linkedin: '',
        github: '',
        profileImage: null
    },
    summary: '',
    education: [],
    experience: [],
    skills: [],
    certifications: [],
    projects: [],
    languages: []
};

// ===========================
// UTILITY FUNCTIONS
// ===========================

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const toastId = type === 'success' ? 'successToast' : 'errorToast';
    const toast = document.getElementById(toastId);
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Generate unique ID
 */
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Format date
 */
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

/**
 * Validate email
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number
 */
function validatePhone(phone) {
    if (!phone) return true; // Optional field
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
    return phoneRegex.test(phone);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Calculate resume completion percentage
 */
function calculateCompletion() {
    let completed = 0;
    const total = 8; // Personal info, summary, education, experience, skills, certifications, projects, languages

    if (resumeData.personal.fullName && resumeData.personal.email) completed++;
    if (resumeData.summary) completed++;
    if (resumeData.education.length > 0) completed++;
    if (resumeData.experience.length > 0) completed++;
    if (resumeData.skills.length > 0) completed++;
    if (resumeData.certifications.length > 0) completed++;
    if (resumeData.projects.length > 0) completed++;
    if (resumeData.languages.length > 0) completed++;

    const percentage = Math.round((completed / total) * 100);
    return percentage;
}

/**
 * Update completion indicator
 */
function updateCompletion() {
    const percentage = calculateCompletion();
    document.getElementById('completionPercentage').textContent = percentage + '%';
    document.getElementById('completionFill').style.width = percentage + '%';
}

// ===========================
// LOCAL STORAGE MANAGEMENT
// ===========================

/**
 * Save resume data to localStorage
 */
function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    updateCompletion();
}

/**
 * Load resume data from localStorage
 */
function loadFromStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const loaded = JSON.parse(saved);
            Object.assign(resumeData, loaded);
            populateFormFromData();
            updateResumePreview();
            showToast('Resume loaded from storage', 'success');
        } catch (error) {
            console.error('Error loading from storage:', error);
            showToast('Error loading saved data', 'error');
        }
    }
    updateCompletion();
}

/**
 * Clear all data
 */
function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
        Object.keys(resumeData).forEach(key => {
            if (Array.isArray(resumeData[key])) {
                resumeData[key] = [];
            } else if (typeof resumeData[key] === 'object' && resumeData[key] !== null) {
                Object.keys(resumeData[key]).forEach(subKey => {
                    resumeData[key][subKey] = '';
                });
            } else {
                resumeData[key] = '';
            }
        });
        
        document.getElementById('resumeForm').reset();
        document.getElementById('imagePreview').innerHTML = '<i class="fas fa-camera"></i><span>Upload Photo</span>';
        document.getElementById('educationEntries').innerHTML = '';
        document.getElementById('experienceEntries').innerHTML = '';
        document.getElementById('certificationsEntries').innerHTML = '';
        document.getElementById('projectsEntries').innerHTML = '';
        document.getElementById('skillsList').innerHTML = '';
        document.getElementById('languagesList').innerHTML = '';
        
        saveToStorage();
        updateResumePreview();
        showToast('All data cleared', 'success');
    }
}

// ===========================
// THEME MANAGEMENT
// ===========================

/**
 * Toggle dark mode
 */
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem(THEME_KEY, isDarkMode);
    
    const themeIcon = document.getElementById('themeToggle').querySelector('i');
    themeIcon.classList.toggle('fa-moon');
    themeIcon.classList.toggle('fa-sun');
}

/**
 * Initialize theme
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'true' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.body.classList.add('dark-mode');
        document.getElementById('themeToggle').querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
}

// ===========================
// PERSONAL INFORMATION HANDLING
// ===========================

/**
 * Handle profile image upload
 */
function handleImageUpload(file) {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
        showToast('Please upload a valid image file', 'error');
        return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        showToast('Image size should be less than 2MB', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        resumeData.personal.profileImage = e.target.result;
        const preview = document.getElementById('imagePreview');
        preview.innerHTML = `<img src="${e.target.result}" alt="Profile">`;
        saveToStorage();
        updateResumePreview();
        showToast('Profile image updated', 'success');
    };
    reader.readAsDataURL(file);
}

/**
 * Populate form from resume data
 */
function populateFormFromData() {
    // Personal Information
    document.getElementById('fullName').value = resumeData.personal.fullName;
    document.getElementById('email').value = resumeData.personal.email;
    document.getElementById('phone').value = resumeData.personal.phone;
    document.getElementById('address').value = resumeData.personal.address;
    document.getElementById('linkedin').value = resumeData.personal.linkedin;
    document.getElementById('github').value = resumeData.personal.github;

    // Profile Image
    if (resumeData.personal.profileImage) {
        document.getElementById('imagePreview').innerHTML = `<img src="${resumeData.personal.profileImage}" alt="Profile">`;
    }

    // Summary
    document.getElementById('summary').value = resumeData.summary;

    // Education
    document.getElementById('educationEntries').innerHTML = '';
    resumeData.education.forEach(edu => addEducationEntry(edu));

    // Experience
    document.getElementById('experienceEntries').innerHTML = '';
    resumeData.experience.forEach(exp => addExperienceEntry(exp));

    // Skills
    renderSkills();

    // Certifications
    document.getElementById('certificationsEntries').innerHTML = '';
    resumeData.certifications.forEach(cert => addCertificationEntry(cert));

    // Projects
    document.getElementById('projectsEntries').innerHTML = '';
    resumeData.projects.forEach(proj => addProjectEntry(proj));

    // Languages
    renderLanguages();
}

// ===========================
// DYNAMIC ENTRIES - EDUCATION
// ===========================

/**
 * Add education entry
 */
function addEducationEntry(data = {}) {
    const id = data.id || generateId();
    const entry = {
        id,
        school: data.school || '',
        degree: data.degree || '',
        field: data.field || '',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        description: data.description || ''
    };

    if (!data.id) {
        resumeData.education.push(entry);
    }

    const container = document.getElementById('educationEntries');
    const entryDiv = document.createElement('div');
    entryDiv.className = 'entry';
    entryDiv.dataset.id = id;

    entryDiv.innerHTML = `
        <div class="entry-header">
            <div class="entry-title">${entry.school || 'Education Entry'}</div>
            <button type="button" class="delete-btn" aria-label="Delete education entry">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
        <div class="entry-grid">
            <input type="text" class="education-school" placeholder="School/University" value="${entry.school}" data-id="${id}">
            <input type="text" class="education-degree" placeholder="Degree (e.g., B.S.)" value="${entry.degree}" data-id="${id}">
            <input type="text" class="education-field" placeholder="Field of Study" value="${entry.field}" data-id="${id}">
            <input type="date" class="education-startDate" value="${entry.startDate}" data-id="${id}">
            <input type="date" class="education-endDate" value="${entry.endDate}" data-id="${id}">
        </div>
        <textarea class="education-description" placeholder="Additional information" data-id="${id}">${entry.description}</textarea>
    `;

    // Delete button
    entryDiv.querySelector('.delete-btn').addEventListener('click', () => {
        resumeData.education = resumeData.education.filter(e => e.id !== id);
        entryDiv.remove();
        saveToStorage();
        updateResumePreview();
    });

    // Input change handlers
    entryDiv.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('change', () => {
            const idx = resumeData.education.findIndex(e => e.id === id);
            if (idx > -1) {
                const fieldName = input.classList[0].replace('education-', '');
                resumeData.education[idx][fieldName] = input.value;
                if (input.classList.contains('education-school')) {
                    entryDiv.querySelector('.entry-title').textContent = input.value || 'Education Entry';
                }
                saveToStorage();
                updateResumePreview();
            }
        });
    });

    container.appendChild(entryDiv);
}

// ===========================
// DYNAMIC ENTRIES - EXPERIENCE
// ===========================

/**
 * Add work experience entry
 */
function addExperienceEntry(data = {}) {
    const id = data.id || generateId();
    const entry = {
        id,
        jobTitle: data.jobTitle || '',
        company: data.company || '',
        startDate: data.startDate || '',
        endDate: data.endDate || '',
        currentlyWorking: data.currentlyWorking || false,
        description: data.description || ''
    };

    if (!data.id) {
        resumeData.experience.push(entry);
    }

    const container = document.getElementById('experienceEntries');
    const entryDiv = document.createElement('div');
    entryDiv.className = 'entry';
    entryDiv.dataset.id = id;

    entryDiv.innerHTML = `
        <div class="entry-header">
            <div class="entry-title">${entry.jobTitle || entry.company || 'Work Experience'}</div>
            <button type="button" class="delete-btn" aria-label="Delete work experience">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
        <div class="entry-grid">
            <input type="text" class="experience-jobTitle" placeholder="Job Title" value="${entry.jobTitle}" data-id="${id}">
            <input type="text" class="experience-company" placeholder="Company Name" value="${entry.company}" data-id="${id}">
            <input type="date" class="experience-startDate" value="${entry.startDate}" data-id="${id}">
            <input type="date" class="experience-endDate" value="${entry.endDate}" data-id="${id}" ${entry.currentlyWorking ? 'disabled' : ''}>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <input type="checkbox" id="currently-${id}" class="experience-currentlyWorking" data-id="${id}" ${entry.currentlyWorking ? 'checked' : ''}>
            <label for="currently-${id}" style="margin: 0; font-size: 0.85rem;">Currently working here</label>
        </div>
        <textarea class="experience-description" placeholder="Describe your responsibilities and achievements" data-id="${id}">${entry.description}</textarea>
    `;

    // Delete button
    entryDiv.querySelector('.delete-btn').addEventListener('click', () => {
        resumeData.experience = resumeData.experience.filter(e => e.id !== id);
        entryDiv.remove();
        saveToStorage();
        updateResumePreview();
    });

    // Currently working checkbox
    entryDiv.querySelector('.experience-currentlyWorking').addEventListener('change', (e) => {
        const idx = resumeData.experience.findIndex(exp => exp.id === id);
        if (idx > -1) {
            resumeData.experience[idx].currentlyWorking = e.target.checked;
            entryDiv.querySelector('.experience-endDate').disabled = e.target.checked;
            saveToStorage();
            updateResumePreview();
        }
    });

    // Input change handlers
    entryDiv.querySelectorAll('input[type="text"], input[type="date"], textarea').forEach(input => {
        input.addEventListener('change', () => {
            const idx = resumeData.experience.findIndex(e => e.id === id);
            if (idx > -1) {
                const fieldName = input.classList[0].replace('experience-', '');
                resumeData.experience[idx][fieldName] = input.value;
                if (input.classList.contains('experience-jobTitle') || input.classList.contains('experience-company')) {
                    entryDiv.querySelector('.entry-title').textContent = 
                        document.querySelector(`.experience-jobTitle[data-id="${id}"]`)?.value ||
                        document.querySelector(`.experience-company[data-id="${id}"]`)?.value ||
                        'Work Experience';
                }
                saveToStorage();
                updateResumePreview();
            }
        });
    });

    container.appendChild(entryDiv);
}

// ===========================
// DYNAMIC ENTRIES - CERTIFICATIONS
// ===========================

/**
 * Add certification entry
 */
function addCertificationEntry(data = {}) {
    const id = data.id || generateId();
    const entry = {
        id,
        certificationName: data.certificationName || '',
        issuer: data.issuer || '',
        issueDate: data.issueDate || '',
        expiryDate: data.expiryDate || '',
        credentialUrl: data.credentialUrl || ''
    };

    if (!data.id) {
        resumeData.certifications.push(entry);
    }

    const container = document.getElementById('certificationsEntries');
    const entryDiv = document.createElement('div');
    entryDiv.className = 'entry';
    entryDiv.dataset.id = id;

    entryDiv.innerHTML = `
        <div class="entry-header">
            <div class="entry-title">${entry.certificationName || 'Certification'}</div>
            <button type="button" class="delete-btn" aria-label="Delete certification">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
        <div class="entry-grid">
            <input type="text" class="cert-name" placeholder="Certification Name" value="${entry.certificationName}" data-id="${id}">
            <input type="text" class="cert-issuer" placeholder="Issuer" value="${entry.issuer}" data-id="${id}">
            <input type="date" class="cert-issueDate" value="${entry.issueDate}" data-id="${id}">
            <input type="date" class="cert-expiryDate" value="${entry.expiryDate}" data-id="${id}">
        </div>
        <input type="url" class="cert-url" placeholder="Credential URL (optional)" value="${entry.credentialUrl}" data-id="${id}">
    `;

    // Delete button
    entryDiv.querySelector('.delete-btn').addEventListener('click', () => {
        resumeData.certifications = resumeData.certifications.filter(c => c.id !== id);
        entryDiv.remove();
        saveToStorage();
        updateResumePreview();
    });

    // Input change handlers
    entryDiv.querySelectorAll('input').forEach(input => {
        input.addEventListener('change', () => {
            const idx = resumeData.certifications.findIndex(c => c.id === id);
            if (idx > -1) {
                const fieldName = input.classList[0].replace('cert-', '');
                resumeData.certifications[idx][fieldName] = input.value;
                if (input.classList.contains('cert-name')) {
                    entryDiv.querySelector('.entry-title').textContent = input.value || 'Certification';
                }
                saveToStorage();
                updateResumePreview();
            }
        });
    });

    container.appendChild(entryDiv);
}

// ===========================
// DYNAMIC ENTRIES - PROJECTS
// ===========================

/**
 * Add project entry
 */
function addProjectEntry(data = {}) {
    const id = data.id || generateId();
    const entry = {
        id,
        projectName: data.projectName || '',
        description: data.description || '',
        technologies: data.technologies || '',
        projectUrl: data.projectUrl || '',
        githubUrl: data.githubUrl || ''
    };

    if (!data.id) {
        resumeData.projects.push(entry);
    }

    const container = document.getElementById('projectsEntries');
    const entryDiv = document.createElement('div');
    entryDiv.className = 'entry';
    entryDiv.dataset.id = id;

    entryDiv.innerHTML = `
        <div class="entry-header">
            <div class="entry-title">${entry.projectName || 'Project'}</div>
            <button type="button" class="delete-btn" aria-label="Delete project">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
        <input type="text" class="project-name" placeholder="Project Name" value="${entry.projectName}" data-id="${id}">
        <textarea class="project-description" placeholder="Project description" data-id="${id}">${entry.description}</textarea>
        <div class="entry-grid">
            <input type="text" class="project-technologies" placeholder="Technologies used (comma-separated)" value="${entry.technologies}" data-id="${id}">
            <input type="url" class="project-url" placeholder="Project URL" value="${entry.projectUrl}" data-id="${id}">
            <input type="url" class="project-github" placeholder="GitHub URL" value="${entry.githubUrl}" data-id="${id}">
        </div>
    `;

    // Delete button
    entryDiv.querySelector('.delete-btn').addEventListener('click', () => {
        resumeData.projects = resumeData.projects.filter(p => p.id !== id);
        entryDiv.remove();
        saveToStorage();
        updateResumePreview();
    });

    // Input change handlers
    entryDiv.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('change', () => {
            const idx = resumeData.projects.findIndex(p => p.id === id);
            if (idx > -1) {
                const fieldName = input.classList[0].replace('project-', '');
                resumeData.projects[idx][fieldName] = input.value;
                if (input.classList.contains('project-name')) {
                    entryDiv.querySelector('.entry-title').textContent = input.value || 'Project';
                }
                saveToStorage();
                updateResumePreview();
            }
        });
    });

    container.appendChild(entryDiv);
}

// ===========================
// SKILLS & LANGUAGES
// ===========================

/**
 * Render skills tags
 */
function renderSkills() {
    const container = document.getElementById('skillsList');
    container.innerHTML = '';
    resumeData.skills.forEach(skill => {
        const tag = document.createElement('div');
        tag.className = 'skill-tag';
        tag.innerHTML = `
            ${escapeHtml(skill)}
            <button type="button" data-skill="${escapeHtml(skill)}">
                <i class="fas fa-times"></i>
            </button>
        `;
        tag.querySelector('button').addEventListener('click', () => {
            resumeData.skills = resumeData.skills.filter(s => s !== skill);
            renderSkills();
            saveToStorage();
            updateResumePreview();
        });
        container.appendChild(tag);
    });
}

/**
 * Add skill
 */
function addSkill() {
    const input = document.getElementById('skillsInput');
    const skill = input.value.trim();

    if (!skill) {
        showToast('Please enter a skill', 'error');
        return;
    }

    if (resumeData.skills.includes(skill)) {
        showToast('This skill is already added', 'error');
        return;
    }

    resumeData.skills.push(skill);
    input.value = '';
    renderSkills();
    saveToStorage();
    updateResumePreview();
}

/**
 * Render language tags
 */
function renderLanguages() {
    const container = document.getElementById('languagesList');
    container.innerHTML = '';
    resumeData.languages.forEach(lang => {
        const tag = document.createElement('div');
        tag.className = 'language-tag';
        tag.innerHTML = `
            ${escapeHtml(lang.name)} - ${escapeHtml(lang.proficiency)}
            <button type="button" data-language="${escapeHtml(lang.name)}">
                <i class="fas fa-times"></i>
            </button>
        `;
        tag.querySelector('button').addEventListener('click', () => {
            resumeData.languages = resumeData.languages.filter(l => l.name !== lang.name);
            renderLanguages();
            saveToStorage();
            updateResumePreview();
        });
        container.appendChild(tag);
    });
}

/**
 * Add language
 */
function addLanguage() {
    const input = document.getElementById('languageInput');
    const proficiency = document.getElementById('proficiencyLevel').value;
    const language = input.value.trim();

    if (!language) {
        showToast('Please enter a language', 'error');
        return;
    }

    if (resumeData.languages.some(l => l.name.toLowerCase() === language.toLowerCase())) {
        showToast('This language is already added', 'error');
        return;
    }

    resumeData.languages.push({ name: language, proficiency });
    input.value = '';
    renderLanguages();
    saveToStorage();
    updateResumePreview();
}

// ===========================
// FORM VALIDATION
// ===========================

/**
 * Validate resume data
 */
function validateResumeData() {
    const errors = [];

    if (!resumeData.personal.fullName.trim()) {
        errors.push('Full name is required');
    }

    if (!resumeData.personal.email.trim()) {
        errors.push('Email is required');
    } else if (!validateEmail(resumeData.personal.email)) {
        errors.push('Email format is invalid');
    }

    if (resumeData.personal.phone && !validatePhone(resumeData.personal.phone)) {
        errors.push('Phone number format is invalid');
    }

    return errors;
}

/**
 * Validate form on submit
 */
function validateForm() {
    const errors = validateResumeData();
    
    if (errors.length > 0) {
        errors.forEach(error => showToast(error, 'error'));
        return false;
    }
    
    return true;
}

// ===========================
// AI FEATURES (SIMULATED)
// ===========================

/**
 * Generate professional summary
 */
function generateSummary() {
    const randomIndex = Math.floor(Math.random() * AI_SUGGESTIONS.summaries.length);
    const summary = AI_SUGGESTIONS.summaries[randomIndex];
    document.getElementById('summary').value = summary;
    resumeData.summary = summary;
    saveToStorage();
    updateResumePreview();
    showToast('Professional summary generated! Feel free to customize it.', 'success');
}

/**
 * Generate skill suggestions
 */
function generateSkills() {
    const randomIndex = Math.floor(Math.random() * AI_SUGGESTIONS.skills.length);
    const suggestedSkills = AI_SUGGESTIONS.skills[randomIndex];

    suggestedSkills.forEach(skill => {
        if (!resumeData.skills.includes(skill)) {
            resumeData.skills.push(skill);
        }
    });

    renderSkills();
    saveToStorage();
    updateResumePreview();
    showToast('Skills suggested! Review and customize as needed.', 'success');
}

/**
 * Generate project description
 */
function generateProjectDescription() {
    const randomIndex = Math.floor(Math.random() * AI_SUGGESTIONS.projectDescriptions.length);
    return AI_SUGGESTIONS.projectDescriptions[randomIndex];
}

// ===========================
// RESUME PREVIEW GENERATION
// ===========================

/**
 * Update character counter for summary
 */
function updateSummaryCounter() {
    const summary = document.getElementById('summary').value;
    document.getElementById('summaryCounter').textContent = summary.length;
}

/**
 * Generate resume HTML
 */
function generateResumeHTML() {
    let html = '';

    // Header with profile image
    html += '<div class="resume-header">';
    
    if (resumeData.personal.profileImage) {
        html += `<div class="resume-profile-section">
                    <img src="${resumeData.personal.profileImage}" alt="Profile" class="resume-profile-image">
                    <div>
                        <div class="resume-name">${escapeHtml(resumeData.personal.fullName)}</div>
                        <div class="resume-contact-info">
                            ${resumeData.personal.email ? `<a href="mailto:${escapeHtml(resumeData.personal.email)}"><i class="fas fa-envelope"></i> ${escapeHtml(resumeData.personal.email)}</a>` : ''}
                            ${resumeData.personal.phone ? `<span><i class="fas fa-phone"></i> ${escapeHtml(resumeData.personal.phone)}</span>` : ''}
                            ${resumeData.personal.address ? `<span><i class="fas fa-map-marker-alt"></i> ${escapeHtml(resumeData.personal.address)}</span>` : ''}
                            ${resumeData.personal.linkedin ? `<a href="${escapeHtml(resumeData.personal.linkedin)}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a>` : ''}
                            ${resumeData.personal.github ? `<a href="${escapeHtml(resumeData.personal.github)}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : ''}
                        </div>
                    </div>
                </div>`;
    } else {
        html += `<div class="resume-name">${escapeHtml(resumeData.personal.fullName)}</div>`;
        html += '<div class="resume-contact-info">';
        if (resumeData.personal.email) html += `<a href="mailto:${escapeHtml(resumeData.personal.email)}"><i class="fas fa-envelope"></i> ${escapeHtml(resumeData.personal.email)}</a>`;
        if (resumeData.personal.phone) html += `<span><i class="fas fa-phone"></i> ${escapeHtml(resumeData.personal.phone)}</span>`;
        if (resumeData.personal.address) html += `<span><i class="fas fa-map-marker-alt"></i> ${escapeHtml(resumeData.personal.address)}</span>`;
        if (resumeData.personal.linkedin) html += `<a href="${escapeHtml(resumeData.personal.linkedin)}" target="_blank"><i class="fab fa-linkedin"></i> LinkedIn</a>`;
        if (resumeData.personal.github) html += `<a href="${escapeHtml(resumeData.personal.github)}" target="_blank"><i class="fab fa-github"></i> GitHub</a>`;
        html += '</div>';
    }

    html += '</div>';

    // Professional Summary
    if (resumeData.summary) {
        html += `<div class="section-title">Professional Summary</div>
                <div class="resume-entry">
                    <div class="resume-entry-description">${escapeHtml(resumeData.summary)}</div>
                </div>`;
    }

    // Education
    if (resumeData.education.length > 0) {
        html += '<div class="section-title">Education</div>';
        resumeData.education.forEach(edu => {
            html += `<div class="resume-entry">
                        <div class="resume-entry-title">${escapeHtml(edu.school)}</div>
                        <div class="resume-entry-subtitle">${escapeHtml(edu.degree)} in ${escapeHtml(edu.field)}</div>
                        <div class="resume-entry-meta">${formatDate(edu.startDate)} - ${formatDate(edu.endDate)}</div>
                        ${edu.description ? `<div class="resume-entry-description">${escapeHtml(edu.description)}</div>` : ''}
                    </div>`;
        });
    }

    // Work Experience
    if (resumeData.experience.length > 0) {
        html += '<div class="section-title">Work Experience</div>';
        resumeData.experience.forEach(exp => {
            html += `<div class="resume-entry">
                        <div class="resume-entry-title">${escapeHtml(exp.jobTitle)}</div>
                        <div class="resume-entry-subtitle">${escapeHtml(exp.company)}</div>
                        <div class="resume-entry-meta">${formatDate(exp.startDate)} - ${exp.currentlyWorking ? 'Present' : formatDate(exp.endDate)}</div>
                        ${exp.description ? `<div class="resume-entry-description">${escapeHtml(exp.description)}</div>` : ''}
                    </div>`;
        });
    }

    // Skills
    if (resumeData.skills.length > 0) {
        html += '<div class="section-title">Skills</div>';
        html += '<div class="resume-skill-group">';
        resumeData.skills.forEach(skill => {
            html += `<span class="resume-skill-badge">${escapeHtml(skill)}</span>`;
        });
        html += '</div>';
    }

    // Certifications
    if (resumeData.certifications.length > 0) {
        html += '<div class="section-title">Certifications</div>';
        resumeData.certifications.forEach(cert => {
            html += `<div class="resume-entry">
                        <div class="resume-entry-title">${escapeHtml(cert.certificationName)}</div>
                        <div class="resume-entry-subtitle">${escapeHtml(cert.issuer)}</div>
                        <div class="resume-entry-meta">Issued: ${formatDate(cert.issueDate)} ${cert.expiryDate ? `| Expires: ${formatDate(cert.expiryDate)}` : ''}</div>
                        ${cert.credentialUrl ? `<div><a href="${escapeHtml(cert.credentialUrl)}" target="_blank">View Credential</a></div>` : ''}
                    </div>`;
        });
    }

    // Projects
    if (resumeData.projects.length > 0) {
        html += '<div class="section-title">Projects</div>';
        resumeData.projects.forEach(proj => {
            html += `<div class="resume-entry">
                        <div class="resume-entry-title">${escapeHtml(proj.projectName)}</div>
                        ${proj.technologies ? `<div class="resume-entry-meta">Technologies: ${escapeHtml(proj.technologies)}</div>` : ''}
                        ${proj.description ? `<div class="resume-entry-description">${escapeHtml(proj.description)}</div>` : ''}
                        <div>
                            ${proj.projectUrl ? `<a href="${escapeHtml(proj.projectUrl)}" target="_blank"><i class="fas fa-link"></i> View Project</a> | ` : ''}
                            ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank"><i class="fab fa-github"></i> GitHub</a>` : ''}
                        </div>
                    </div>`;
        });
    }

    // Languages
    if (resumeData.languages.length > 0) {
        html += '<div class="section-title">Languages</div>';
        html += '<div class="resume-skill-group">';
        resumeData.languages.forEach(lang => {
            html += `<span class="resume-skill-badge">${escapeHtml(lang.name)} - ${escapeHtml(lang.proficiency)}</span>`;
        });
        html += '</div>';
    }

    return html;
}

/**
 * Update resume preview
 */
function updateResumePreview() {
    const preview = document.getElementById('resumePreview');
    preview.innerHTML = generateResumeHTML();
}

// ===========================
// TEMPLATE SWITCHING
// ===========================

/**
 * Change resume template
 */
function changeTemplate(templateName) {
    const preview = document.getElementById('resumePreview');
    preview.classList.remove('modern', 'professional', 'minimalist');
    preview.classList.add(templateName);

    // Update active button
    document.querySelectorAll('.template-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.template === templateName) {
            btn.classList.add('active');
        }
    });
}

// ===========================
// PDF EXPORT
// ===========================

/**
 * Download resume as PDF
 */
async function downloadPDF() {
    if (!validateForm()) {
        return;
    }

    try {
        showToast('Generating PDF...', 'success');

        const element = document.getElementById('resumePreview');
        const opt = {
            margin: 10,
            filename: `${resumeData.personal.fullName || 'Resume'}_${new Date().getFullYear()}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        await html2pdf().set(opt).from(element).save();
        showToast('Resume downloaded successfully!', 'success');
    } catch (error) {
        console.error('Error generating PDF:', error);
        showToast('Error generating PDF. Please try again.', 'error');
    }
}

/**
 * Print resume
 */
function printResume() {
    window.print();
}

// ===========================
// SECTION COLLAPSE/EXPAND
// ===========================

/**
 * Initialize section toggles
 */
function initializeSectionToggles() {
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', () => {
            const section = header.closest('.form-section');
            section.classList.toggle('collapsed');
        });
    });
}

// ===========================
// EVENT LISTENERS SETUP
// ===========================

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Download PDF
    document.getElementById('downloadBtn').addEventListener('click', downloadPDF);

    // Personal information inputs
    ['fullName', 'email', 'phone', 'address', 'linkedin', 'github'].forEach(id => {
        document.getElementById(id).addEventListener('change', () => {
            resumeData.personal[id] = document.getElementById(id).value;
            saveToStorage();
            updateResumePreview();
            updateCompletion();
        });
    });

    // Profile image upload
    document.getElementById('profileImage').addEventListener('change', (e) => {
        handleImageUpload(e.target.files[0]);
    });

    document.getElementById('imagePreview').addEventListener('click', () => {
        document.getElementById('profileImage').click();
    });

    // Summary
    document.getElementById('summary').addEventListener('change', () => {
        resumeData.summary = document.getElementById('summary').value;
        saveToStorage();
        updateResumePreview();
        updateCompletion();
    });

    document.getElementById('summary').addEventListener('input', updateSummaryCounter);

    // AI Features
    document.getElementById('generateSummary').addEventListener('click', (e) => {
        e.preventDefault();
        generateSummary();
    });

    document.getElementById('generateSkills').addEventListener('click', (e) => {
        e.preventDefault();
        generateSkills();
    });

    // Dynamic sections
    document.getElementById('addEducation').addEventListener('click', (e) => {
        e.preventDefault();
        addEducationEntry();
    });

    document.getElementById('addExperience').addEventListener('click', (e) => {
        e.preventDefault();
        addExperienceEntry();
    });

    document.getElementById('addCertification').addEventListener('click', (e) => {
        e.preventDefault();
        addCertificationEntry();
    });

    document.getElementById('addProject').addEventListener('click', (e) => {
        e.preventDefault();
        addProjectEntry();
    });

    // Skills
    document.getElementById('addSkillBtn').addEventListener('click', (e) => {
        e.preventDefault();
        addSkill();
    });

    document.getElementById('skillsInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    });

    // Languages
    document.getElementById('addLanguageBtn').addEventListener('click', (e) => {
        e.preventDefault();
        addLanguage();
    });

    document.getElementById('languageInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addLanguage();
        }
    });

    // Template selection
    document.querySelectorAll('.template-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            changeTemplate(btn.dataset.template);
        });
    });

    // Form actions
    document.getElementById('resetBtn').addEventListener('click', (e) => {
        e.preventDefault();
        clearAllData();
    });

    document.getElementById('printBtn').addEventListener('click', (e) => {
        e.preventDefault();
        printResume();
    });

    document.getElementById('printPreviewBtn').addEventListener('click', (e) => {
        e.preventDefault();
        printResume();
    });

    // Form submission
    document.getElementById('resumeForm').addEventListener('submit', (e) => {
        e.preventDefault();
    });

    // Auto-save on input
    document.getElementById('resumeForm').addEventListener('input', () => {
        saveToStorage();
    });
}

// ===========================
// INITIALIZATION
// ===========================

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('Initializing Resume Builder...');
    
    // Initialize theme
    initializeTheme();
    
    // Initialize section toggles
    initializeSectionToggles();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load saved data
    loadFromStorage();
    
    // Update preview
    updateResumePreview();
    updateCompletion();
    
    // Initialize summary counter
    updateSummaryCounter();
    
    console.log('Resume Builder initialized successfully!');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);

// Auto-save before page unload
window.addEventListener('beforeunload', () => {
    saveToStorage();
});
