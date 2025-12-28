/* ==================================================
   PIIMA BEKOBOD - Main JavaScript
   ================================================== */

// ==================== GLOBAL VARIABLES ====================

let currentUser = null;
let currentQuestion = 0;
let userAnswers = new Array(50).fill(null);
let timerInterval = null;
let timeLeft = 45 * 60; // 45 minutes in seconds
let testStarted = false;
let warningsCount = 2;
let validCodes = ['123456', '111111', '000000']; // Demo codes
let currentTestCode = ''; // Store current test code
let fullscreenTimerInterval = null;
let fullscreenTimeLeft = 30;
let currentMajor = null; // 'aniq' or 'tabiiy'
let pendingNavigation = null; // Store pending navigation after major selection

// ==================== AUTHENTICATION ====================

function switchAuthTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.auth-tab');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        tabs[0].classList.add('active');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        tabs[1].classList.add('active');
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
    
    // Clear errors
    document.getElementById('login-error').textContent = '';
    document.getElementById('register-error').textContent = '';
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const school = document.getElementById('register-school').value.trim();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    const errorEl = document.getElementById('register-error');
    
    // Validation
    if (password !== confirm) {
        errorEl.textContent = 'Passwords do not match';
        return;
    }
    
    if (password.length < 6) {
        errorEl.textContent = 'Password must be at least 6 characters';
        return;
    }
    
    // Check existing user
    const users = JSON.parse(localStorage.getItem('edu_users') || '[]');
    if (users.find(u => u.email === email)) {
        errorEl.textContent = 'User with this email already exists';
        return;
    }
    
    // Create user
    const newUser = {
        id: Date.now(),
        name,
        email,
        school,
        password,
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('edu_users', JSON.stringify(users));
    
    // Auto login
    loginUser(newUser);
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('login-error');
    
    const users = JSON.parse(localStorage.getItem('edu_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        errorEl.textContent = 'Invalid email or password';
        return;
    }
    
    loginUser(user);
}

function loginUser(user) {
    currentUser = user;
    localStorage.setItem('edu_current_user', JSON.stringify(user));
    
    // Update user display
    updateUserDisplay();
    
    // Go to home
    document.getElementById('auth-page').classList.remove('active');
    document.getElementById('home-page').classList.add('active');
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('edu_current_user');
    
    // Return to auth page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('auth-page').classList.add('active');
    
    // Clear forms
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
    switchAuthTab('login');
}

function updateUserDisplay() {
    const displayNames = ['user-display-name', 'user-display-name-chsb', 'user-display-name-dtm', 'user-display-name-me'];
    displayNames.forEach(id => {
        const el = document.getElementById(id);
        if (el && currentUser) {
            el.textContent = `👤 ${currentUser.name}`;
        }
    });
}

function checkAuth() {
    const savedUser = localStorage.getItem('edu_current_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserDisplay();
        document.getElementById('auth-page').classList.remove('active');
        document.getElementById('home-page').classList.add('active');
    }
}

// ==================== NAVIGATION ====================

function navigateTo(page) {
    // Check if major selection is needed for CHSB or DTM
    if ((page === 'chsb' || page === 'dtm') && !currentMajor) {
        pendingNavigation = page;
        showMajorModal();
        return;
    }
    
    // Block DTM for Tabiiy Fanlar
    if (page === 'dtm' && currentMajor === 'tabiiy') {
        showDTMBlockedModal();
        return;
    }
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Show target page
    document.getElementById(`${page}-page`).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.page === page) {
            btn.classList.add('active');
        }
    });

    // Reset CHSB on navigation
    if (page === 'chsb' && !testStarted) {
        resetCHSB();
    }
    
    // Load profile data when navigating to Me page
    if (page === 'me') {
        loadProfileData();
    }
}

// Navigation handlers
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        navigateTo(btn.dataset.page);
    });
});

// ==================== CHSB - CODE VALIDATION ====================

function validateCode() {
    const codeInput = document.getElementById('access-code');
    const errorMsg = document.getElementById('code-error');
    const code = codeInput.value.trim();

    if (code.length !== 6) {
        errorMsg.textContent = 'Code must be 6 characters';
        codeInput.style.borderColor = '#ef4444';
        return;
    }

    if (!validCodes.includes(code)) {
        errorMsg.textContent = 'Invalid access code';
        codeInput.style.borderColor = '#ef4444';
        return;
    }

    // Code valid - start test
    errorMsg.textContent = '';
    codeInput.style.borderColor = '#e5e2dc';
    currentTestCode = code; // Save the code
    startTest();
}

// ==================== CHSB - TEST ====================

function startTest() {
    testStarted = true;
    warningsCount = 2;
    
    // Hide code entry, show test
    document.getElementById('chsb-code-entry').classList.add('hidden');
    document.getElementById('chsb-test').classList.remove('hidden');
    
    // Request fullscreen
    enterFullscreen();
    
    // Start timer
    startTimer();
    
    // Create question navigator
    createQuestionNavigator();
    
    // Show first question
    showQuestion(0);
    
    // Setup monitoring
    setupTestMonitoring();
}

function createQuestionNavigator() {
    const navigator = document.getElementById('question-navigator');
    navigator.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const btn = document.createElement('button');
        btn.className = 'q-nav-btn';
        btn.textContent = i + 1;
        btn.onclick = () => showQuestion(i);
        navigator.appendChild(btn);
    }
}

function updateQuestionNavigator() {
    const buttons = document.querySelectorAll('.q-nav-btn');
    buttons.forEach((btn, i) => {
        btn.classList.remove('current', 'answered');
        
        if (i === currentQuestion) {
            btn.classList.add('current');
        }
        if (userAnswers[i] !== null) {
            btn.classList.add('answered');
        }
    });
}

function showQuestion(index) {
    currentQuestion = index;
    const q = questions[index];
    
    // Update info
    document.getElementById('current-subject').textContent = q.subject;
    document.getElementById('question-counter').textContent = `Question ${index + 1} / 50`;
    document.getElementById('question-text').textContent = `${index + 1}. ${q.question}`;
    
    // Update progress
    const progress = ((index + 1) / 50) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    
    // Show options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    q.options.forEach((option, i) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        if (userAnswers[index] === i) {
            optionEl.classList.add('selected');
        }
        optionEl.textContent = option;
        optionEl.onclick = () => selectOption(i);
        optionsContainer.appendChild(optionEl);
    });
    
    // Navigation buttons
    document.getElementById('prev-btn').style.visibility = index === 0 ? 'hidden' : 'visible';
    
    if (index === 49) {
        document.getElementById('next-btn').classList.add('hidden');
        document.getElementById('finish-btn').classList.remove('hidden');
    } else {
        document.getElementById('next-btn').classList.remove('hidden');
        document.getElementById('finish-btn').classList.add('hidden');
    }
    
    // Update navigator
    updateQuestionNavigator();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestion] = optionIndex;
    
    // Update visually
    document.querySelectorAll('.option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === optionIndex);
    });
    
    // Update navigator
    updateQuestionNavigator();
}

function nextQuestion() {
    if (currentQuestion < 49) {
        showQuestion(currentQuestion + 1);
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        showQuestion(currentQuestion - 1);
    }
}

// ==================== TIMER ====================

function startTimer() {
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            finishTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const timerEl = document.getElementById('timer');
    
    timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Color change on low time
    timerEl.classList.remove('warning', 'danger');
    if (timeLeft <= 300 && timeLeft > 60) {
        timerEl.classList.add('warning');
    } else if (timeLeft <= 60) {
        timerEl.classList.add('danger');
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// ==================== FULLSCREEN & MONITORING ====================

function enterFullscreen() {
    const elem = document.documentElement;
    
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    }
    
    document.getElementById('fullscreen-warning').classList.add('hidden');
    stopFullscreenTimer();
}

function setupTestMonitoring() {
    // Fullscreen monitoring
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    
    // Tab switch monitoring
    document.addEventListener('visibilitychange', handleVisibilityChange);
}

function handleFullscreenChange() {
    if (!testStarted) return;
    
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    
    if (!isFullscreen) {
        showFullscreenWarning();
    }
}

function showFullscreenWarning() {
    document.getElementById('fullscreen-warning').classList.remove('hidden');
    document.getElementById('fullscreen-code').value = '';
    document.getElementById('fullscreen-code-error').textContent = '';
    
    // Start 30 second countdown
    fullscreenTimeLeft = 30;
    updateFullscreenTimer();
    
    fullscreenTimerInterval = setInterval(() => {
        fullscreenTimeLeft--;
        updateFullscreenTimer();
        
        if (fullscreenTimeLeft <= 0) {
            finishTestImmediately();
        }
    }, 1000);
}

function updateFullscreenTimer() {
    document.getElementById('fullscreen-timer').textContent = fullscreenTimeLeft;
}

function stopFullscreenTimer() {
    if (fullscreenTimerInterval) {
        clearInterval(fullscreenTimerInterval);
        fullscreenTimerInterval = null;
    }
}

function validateFullscreenCode() {
    const codeInput = document.getElementById('fullscreen-code');
    const errorEl = document.getElementById('fullscreen-code-error');
    const code = codeInput.value.trim();
    
    if (code === currentTestCode) {
        // Code correct - continue test
        errorEl.textContent = '';
        stopFullscreenTimer();
        enterFullscreen();
    } else {
        errorEl.textContent = 'Invalid code! Enter the correct code to continue.';
        codeInput.style.borderColor = '#ef4444';
    }
}

function finishTestImmediately() {
    stopFullscreenTimer();
    document.getElementById('fullscreen-warning').classList.add('hidden');
    finishTest();
}

function handleVisibilityChange() {
    if (!testStarted) return;
    
    if (document.hidden) {
        warningsCount--;
        document.getElementById('warnings-left').textContent = warningsCount;
        document.getElementById('tab-warning').classList.remove('hidden');
        
        setTimeout(() => {
            document.getElementById('tab-warning').classList.add('hidden');
        }, 3000);
        
        if (warningsCount <= 0) {
            finishTest();
        }
    }
}

// ==================== FINISH TEST ====================

function finishTest() {
    testStarted = false;
    stopTimer();
    stopFullscreenTimer();
    
    // Exit fullscreen
    if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    }
    
    // Hide warnings
    document.getElementById('fullscreen-warning').classList.add('hidden');
    document.getElementById('tab-warning').classList.add('hidden');
    
    // Remove listeners
    document.removeEventListener('fullscreenchange', handleFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    
    // Show results
    calculateResults();
}

function calculateResults() {
    // Hide test, show results
    document.getElementById('chsb-test').classList.add('hidden');
    document.getElementById('chsb-results').classList.remove('hidden');
    
    // Calculate scores by subject
    let algebraScore = 0, geometryScore = 0, physicsScore = 0, englishScore = 0;
    
    for (let i = 0; i < 50; i++) {
        if (userAnswers[i] === questions[i].correct) {
            if (i < 12) algebraScore++;
            else if (i < 20) geometryScore++;
            else if (i < 36) physicsScore++;
            else englishScore++;
        }
    }
    
    const totalScore = algebraScore + geometryScore + physicsScore + englishScore;
    const overallPercent = Math.round((totalScore / 50) * 100);
    
    // Update UI with animation
    animateScore(totalScore, overallPercent);
    
    // Update subject scores
    updateSubjectScores(algebraScore, geometryScore, physicsScore, englishScore);
    
    // Create chart
    createScoreChart(totalScore);
    
    // Generate AI analysis
    generateAIAnalysis(algebraScore, geometryScore, physicsScore, englishScore);
    
    // Save results
    saveResults(totalScore, algebraScore, geometryScore, physicsScore, englishScore);
}

function animateScore(total, percent) {
    const scoreEl = document.getElementById('total-score');
    const percentEl = document.getElementById('overall-percentage');
    
    let currentScore = 0;
    let currentPercent = 0;
    
    const interval = setInterval(() => {
        if (currentScore < total) {
            currentScore++;
            scoreEl.textContent = currentScore;
        }
        if (currentPercent < percent) {
            currentPercent++;
            percentEl.textContent = `${currentPercent}%`;
        }
        if (currentScore >= total && currentPercent >= percent) {
            clearInterval(interval);
        }
    }, 30);
}

function updateSubjectScores(algebra, geometry, physics, english) {
    const algebraPercent = Math.round((algebra / 12) * 100);
    const geometryPercent = Math.round((geometry / 8) * 100);
    const physicsPercent = Math.round((physics / 16) * 100);
    const englishPercent = Math.round((english / 14) * 100);
    
    document.getElementById('algebra-score').textContent = `${algebra}/12 (${algebraPercent}%)`;
    document.getElementById('geometry-score').textContent = `${geometry}/8 (${geometryPercent}%)`;
    document.getElementById('physics-score').textContent = `${physics}/16 (${physicsPercent}%)`;
    document.getElementById('english-score').textContent = `${english}/14 (${englishPercent}%)`;
    
    // Animate progress bars
    setTimeout(() => {
        document.getElementById('algebra-bar').style.width = `${algebraPercent}%`;
        document.getElementById('geometry-bar').style.width = `${geometryPercent}%`;
        document.getElementById('physics-bar').style.width = `${physicsPercent}%`;
        document.getElementById('english-bar').style.width = `${englishPercent}%`;
    }, 100);
}

function createScoreChart(score) {
    const ctx = document.getElementById('score-chart').getContext('2d');
    const percent = (score / 50) * 100;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [percent, 100 - percent],
                backgroundColor: ['#4f46e5', '#e5e2dc'],
                borderWidth: 0
            }]
        },
        options: {
            cutout: '75%',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            animation: {
                animateRotate: true,
                duration: 1500
            }
        }
    });
}

// ==================== AI ANALYSIS ====================

function generateAIAnalysis(algebra, geometry, physics, english) {
    const subjects = [
        { name: 'Algebra', score: algebra, max: 12, percent: (algebra / 12) * 100 },
        { name: 'Geometry', score: geometry, max: 8, percent: (geometry / 8) * 100 },
        { name: 'Physics', score: physics, max: 16, percent: (physics / 16) * 100 },
        { name: 'English', score: english, max: 14, percent: (english / 14) * 100 }
    ];
    
    // Sort by percent
    const sorted = [...subjects].sort((a, b) => b.percent - a.percent);
    
    // Strengths (>= 70%)
    const strengths = sorted.filter(s => s.percent >= 70);
    const strengthsText = strengths.length > 0 
        ? strengths.map(s => `${s.name} (${Math.round(s.percent)}%)`).join(', ')
        : 'All subjects need improvement';
    
    // Weaknesses (< 50%)
    const weaknesses = sorted.filter(s => s.percent < 50);
    const weaknessesText = weaknesses.length > 0
        ? weaknesses.map(s => `${s.name} (${Math.round(s.percent)}%)`).join(', ')
        : 'No critically weak subjects';
    
    // Recommendations
    let recommendations = [];
    
    if (weaknesses.length > 0) {
        recommendations.push(`Focus on: ${weaknesses.map(w => w.name).join(', ')}.`);
    }
    
    const totalPercent = (algebra + geometry + physics + english) / 50 * 100;
    
    if (totalPercent >= 80) {
        recommendations.push('Excellent result! Keep up the good work and reinforce your knowledge.');
    } else if (totalPercent >= 60) {
        recommendations.push('Good result. Review topics where you made mistakes.');
    } else if (totalPercent >= 40) {
        recommendations.push('Average result. Systematic review of material is needed.');
    } else {
        recommendations.push('Start with basic topics and gradually move to complex ones.');
    }
    
    // Specific recommendations
    if (physics < 8) {
        recommendations.push('Physics: Review formulas and laws, solve more problems.');
    }
    if (english < 7) {
        recommendations.push('English: Practice grammar and expand vocabulary.');
    }
    
    document.getElementById('strengths-text').textContent = strengthsText;
    document.getElementById('weaknesses-text').textContent = weaknessesText;
    document.getElementById('recommendations-text').textContent = recommendations.join(' ');
}

// ==================== SAVE RESULTS ====================

function saveResults(total, algebra, geometry, physics, english) {
    const result = {
        date: new Date().toISOString(),
        userId: currentUser ? currentUser.id : null,
        total,
        subjects: { algebra, geometry, physics, english },
        timeSpent: (45 * 60) - timeLeft
    };
    
    // Save to LocalStorage
    let results = JSON.parse(localStorage.getItem('chsb_results') || '[]');
    results.push(result);
    localStorage.setItem('chsb_results', JSON.stringify(results));
}

// ==================== RESET & RESTART ====================

function resetCHSB() {
    currentQuestion = 0;
    userAnswers = new Array(50).fill(null);
    timeLeft = 45 * 60;
    warningsCount = 2;
    testStarted = false;
    
    document.getElementById('chsb-code-entry').classList.remove('hidden');
    document.getElementById('chsb-test').classList.add('hidden');
    document.getElementById('chsb-results').classList.add('hidden');
    document.getElementById('access-code').value = '';
    document.getElementById('code-error').textContent = '';
}

function restartTest() {
    resetCHSB();
    // Generate new code (in real app - request from server)
    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    validCodes.push(newCode);
    alert(`Your new access code: ${newCode}`);
}

// ==================== DTM SCORE ====================

function toggleMathPercent() {
    const mathCert = document.getElementById('math-cert').value;
    const mathPercent = document.getElementById('math-percent');
    
    if (mathCert === 'none') {
        mathPercent.disabled = true;
        mathPercent.value = '';
    } else {
        mathPercent.disabled = false;
    }
}

function calculateDTM() {
    const mathCert = document.getElementById('math-cert').value;
    const mathPercent = parseFloat(document.getElementById('math-percent').value) || 0;
    const englishCert = document.getElementById('english-cert').value;
    const historyCert = document.getElementById('history-cert').value;
    const onatiliCert = document.getElementById('onatili-cert').value;
    
    // Validation
    if (mathCert !== 'none' && (mathPercent < 0 || mathPercent > 100)) {
        alert('Math percentage must be between 0 and 100');
        return;
    }
    
    // Calculate scores
    let mathScore = 0;
    if (mathCert !== 'none') {
        mathScore = Math.round(104 * mathPercent / 100);
    }
    
    let englishScore = 0;
    if (englishCert === 'B2' || englishCert === 'C1') {
        englishScore = 63;
    }
    
    let historyScore = historyCert !== 'none' ? 11 : 0;
    let onatiliScore = onatiliCert !== 'none' ? 11 : 0;
    
    const totalScore = mathScore + englishScore + historyScore + onatiliScore;
    
    // Show result
    const resultEl = document.getElementById('dtm-result');
    resultEl.classList.remove('hidden');
    
    // Animate number
    animateDTMScore(totalScore);
    
    // Show breakdown
    const breakdownEl = document.getElementById('dtm-breakdown');
    breakdownEl.innerHTML = `
        <div class="dtm-breakdown-item">
            <span>📊 Mathematics</span>
            <span>${mathScore} points</span>
        </div>
        <div class="dtm-breakdown-item">
            <span>🌍 English</span>
            <span>${englishScore} points</span>
        </div>
        <div class="dtm-breakdown-item">
            <span>📜 History</span>
            <span>${historyScore} points</span>
        </div>
        <div class="dtm-breakdown-item">
            <span>📖 Ona Tili</span>
            <span>${onatiliScore} points</span>
        </div>
    `;
    
    // Save result
    saveDTMResult(totalScore, mathScore, englishScore, historyScore, onatiliScore);
}

function animateDTMScore(target) {
    const scoreEl = document.getElementById('dtm-total');
    let current = 0;
    
    const interval = setInterval(() => {
        if (current < target) {
            current += Math.ceil(target / 50);
            if (current > target) current = target;
            scoreEl.textContent = current;
        } else {
            clearInterval(interval);
        }
    }, 20);
}

function saveDTMResult(total, math, english, history, onatili) {
    const result = {
        date: new Date().toISOString(),
        userId: currentUser ? currentUser.id : null,
        total,
        breakdown: { math, english, history, onatili }
    };
    
    let results = JSON.parse(localStorage.getItem('dtm_results') || '[]');
    results.push(result);
    localStorage.setItem('dtm_results', JSON.stringify(results));
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    // Check auth
    checkAuth();
    
    // Load saved major
    loadMajor();
    
    // Enter key handler for code input
    document.getElementById('access-code').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validateCode();
        }
    });
    
    // Animate stats on home page
    animateStats();
    
    // Start live activity ticker
    startActivityTicker();
    
    console.log('PIIMA BEKOBOD loaded successfully!');
    console.log('Demo codes for test: 123456, 111111, 000000');
});

// ==================== MAJOR SELECTION ====================

function showMajorModal() {
    document.getElementById('major-modal').classList.remove('hidden');
}

function closeMajorModal() {
    document.getElementById('major-modal').classList.add('hidden');
    pendingNavigation = null;
}

function selectMajor(major) {
    const previousMajor = currentMajor;
    currentMajor = major;
    saveMajor();
    
    // Update UI to show selected major
    updateMajorUI();
    
    // If changing major (not first selection), show confirmation
    if (previousMajor && previousMajor !== major) {
        // Show brief notification
        showMajorChangeNotification(major);
    }
    
    closeMajorModal();
    
    // Continue to pending navigation
    if (pendingNavigation) {
        const page = pendingNavigation;
        pendingNavigation = null;
        navigateTo(page);
    }
    
    // Update profile badge if on profile page
    updateMajorBadge();
}

function updateMajorUI() {
    // Remove selected class from all cards
    document.querySelectorAll('.major-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selected class to current major
    if (currentMajor) {
        const selectedCard = document.getElementById(`major-${currentMajor}`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }
    }
}

function updateMajorBadge() {
    const badgeIcon = document.getElementById('major-badge-icon');
    const badgeText = document.getElementById('major-badge-text');
    const badge = document.getElementById('major-badge');
    
    if (!badgeIcon || !badgeText) return;
    
    if (currentMajor === 'aniq') {
        badgeIcon.textContent = '📐';
        badgeText.textContent = 'Aniq Fanlar';
        badge.classList.remove('not-selected');
    } else if (currentMajor === 'tabiiy') {
        badgeIcon.textContent = '🧬';
        badgeText.textContent = 'Tabiiy Fanlar';
        badge.classList.remove('not-selected');
    } else {
        badgeIcon.textContent = '🎓';
        badgeText.textContent = 'Select Major';
        badge.classList.add('not-selected');
    }
}

function openChangeMajor() {
    // Open major modal for changing
    document.getElementById('major-modal').classList.remove('hidden');
    document.getElementById('major-close-btn').style.display = 'flex';
    document.getElementById('major-hint').style.display = 'none';
    document.getElementById('major-change-hint').style.display = 'block';
    
    // Show current selection
    updateMajorUI();
}

function showMajorChangeNotification(newMajor) {
    const majorName = newMajor === 'aniq' ? 'Aniq Fanlar' : 'Tabiiy Fanlar';
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'major-notification';
    notification.innerHTML = `
        <span>✅ Major changed to <strong>${majorName}</strong></span>
    `;
    document.body.appendChild(notification);
    
    // Remove after animation
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

function saveMajor() {
    if (currentUser) {
        currentUser.major = currentMajor;
        saveUserData();
    }
    sessionStorage.setItem('currentMajor', currentMajor);
}

function loadMajor() {
    // Try to load from user data first
    if (currentUser && currentUser.major) {
        currentMajor = currentUser.major;
    } else {
        // Fall back to session storage
        currentMajor = sessionStorage.getItem('currentMajor');
    }
}

function showDTMBlockedModal() {
    document.getElementById('dtm-blocked-modal').classList.remove('hidden');
}

function closeDTMBlockedModal() {
    document.getElementById('dtm-blocked-modal').classList.add('hidden');
}

function getActiveQuestions() {
    // Return questions based on selected major
    if (currentMajor === 'tabiiy') {
        return questionsTapiiy;
    }
    return questions; // Default ANIQ FANLAR questions
}

function getSubjectInfo(questionIndex) {
    if (currentMajor === 'tabiiy') {
        // TABIIY FANLAR: Biology (1-20), Chemistry (21-36), English (37-50)
        if (questionIndex < 20) return { name: 'Biology', icon: '🧬' };
        if (questionIndex < 36) return { name: 'Chemistry', icon: '⚗️' };
        return { name: 'English', icon: '🌍' };
    } else {
        // ANIQ FANLAR: Algebra (1-12), Geometry (13-20), Physics (21-36), English (37-50)
        if (questionIndex < 12) return { name: 'Algebra', icon: '📐' };
        if (questionIndex < 20) return { name: 'Geometry', icon: '📏' };
        if (questionIndex < 36) return { name: 'Physics', icon: '⚡' };
        return { name: 'English', icon: '🌍' };
    }
}

// ==================== DYNAMIC HOME PAGE ====================

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

function startActivityTicker() {
    const activities = [
        { avatar: '👨‍🎓', text: 'Someone just scored <strong>45/50</strong> on CHSB', time: '2 min ago' },
        { avatar: '👩‍🎓', text: 'New student registered from <strong>School #5</strong>', time: '5 min ago' },
        { avatar: '🎯', text: 'DTM Score calculated: <strong>156 points</strong>', time: '8 min ago' },
        { avatar: '🏆', text: 'Perfect score achieved: <strong>50/50</strong>!', time: '12 min ago' },
        { avatar: '📚', text: 'Someone completed <strong>Algebra</strong> section', time: '15 min ago' },
        { avatar: '⚡', text: 'Fast completion: test done in <strong>25 min</strong>', time: '18 min ago' },
        { avatar: '🌟', text: 'New high score in <strong>Physics</strong>: 16/16', time: '22 min ago' },
        { avatar: '👨‍💻', text: 'Someone improved by <strong>+15 points</strong>', time: '25 min ago' }
    ];
    
    let currentIndex = 0;
    const ticker = document.getElementById('activity-ticker');
    
    if (!ticker) return;
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % activities.length;
        const activity = activities[currentIndex];
        
        ticker.innerHTML = `
            <div class="activity-item">
                <span class="activity-avatar">${activity.avatar}</span>
                <span class="activity-text">${activity.text}</span>
                <span class="activity-time">${activity.time}</span>
            </div>
        `;
    }, 4000);
}


// ==================== PROFILE PAGE (ME) ====================

let currentCertPreview = null;
let currentProjectImage = null;

function switchProfileTab(tab) {
    // Update buttons
    document.querySelectorAll('.profile-nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(tab)) {
            btn.classList.add('active');
        }
    });
    
    // Update sections
    document.querySelectorAll('.profile-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${tab}-section`).classList.add('active');
}

function loadProfileData() {
    if (!currentUser) return;
    
    // Load profile info
    document.getElementById('profile-name').textContent = currentUser.name || 'Your Name';
    document.getElementById('profile-school').textContent = currentUser.school || 'Add your school';
    document.getElementById('profile-email').textContent = currentUser.email;
    
    // Load major badge
    updateMajorBadge();
    
    // Load avatar
    if (currentUser.avatar) {
        document.getElementById('profile-avatar').innerHTML = `
            <img src="${currentUser.avatar}" alt="Avatar">
            <label class="avatar-upload" for="avatar-input">📷</label>
            <input type="file" id="avatar-input" accept="image/*" onchange="uploadAvatar(event)" hidden>
        `;
    }
    
    // Load certificates
    loadCertificates();
    
    // Load interests
    loadInterests();
    
    // Load skills
    loadSkills();
    
    // Load projects
    loadProjects();
}

// ==================== AVATAR ====================

function uploadAvatar(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const avatarData = e.target.result;
        
        // Update UI
        document.getElementById('profile-avatar').innerHTML = `
            <img src="${avatarData}" alt="Avatar">
            <label class="avatar-upload" for="avatar-input">📷</label>
            <input type="file" id="avatar-input" accept="image/*" onchange="uploadAvatar(event)" hidden>
        `;
        
        // Save to user
        currentUser.avatar = avatarData;
        saveUserData();
    };
    reader.readAsDataURL(file);
}

// ==================== CERTIFICATES ====================

function toggleCertCategory(category) {
    const categoryEl = document.querySelector(`#${category}-certs`).closest('.cert-category');
    categoryEl.classList.toggle('open');
}

function uploadCertificate(event, category) {
    const files = event.target.files;
    if (!files.length) return;
    
    let certs = getUserCertificates(category);
    
    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            certs.push({
                id: Date.now() + Math.random(),
                data: e.target.result,
                name: file.name,
                date: new Date().toISOString()
            });
            
            saveUserCertificates(category, certs);
            renderCertificates(category);
        };
        reader.readAsDataURL(file);
    });
    
    event.target.value = '';
}

function getUserCertificates(category) {
    if (!currentUser) return [];
    const key = `certs_${currentUser.id}_${category}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveUserCertificates(category, certs) {
    if (!currentUser) return;
    const key = `certs_${currentUser.id}_${category}`;
    localStorage.setItem(key, JSON.stringify(certs));
}

function loadCertificates() {
    ['math', 'cefr', 'history', 'onatili'].forEach(category => {
        renderCertificates(category);
    });
}

function renderCertificates(category) {
    const certs = getUserCertificates(category);
    const gallery = document.getElementById(`${category}-gallery`);
    const countEl = document.getElementById(`${category}-cert-count`);
    
    countEl.textContent = certs.length;
    
    gallery.innerHTML = certs.map(cert => `
        <div class="cert-item" onclick="previewCertificate('${category}', '${cert.id}')">
            <img src="${cert.data}" alt="${cert.name}">
            <div class="cert-overlay">
                <span>👁️</span>
            </div>
        </div>
    `).join('');
}

function previewCertificate(category, certId) {
    const certs = getUserCertificates(category);
    const cert = certs.find(c => c.id == certId);
    
    if (cert) {
        currentCertPreview = { category, certId };
        document.getElementById('cert-preview-image').src = cert.data;
        document.getElementById('cert-preview-modal').classList.remove('hidden');
    }
}

function closeCertPreview() {
    document.getElementById('cert-preview-modal').classList.add('hidden');
    currentCertPreview = null;
}

function deleteCertificate() {
    if (!currentCertPreview) return;
    
    if (confirm('Are you sure you want to delete this certificate?')) {
        let certs = getUserCertificates(currentCertPreview.category);
        certs = certs.filter(c => c.id != currentCertPreview.certId);
        saveUserCertificates(currentCertPreview.category, certs);
        renderCertificates(currentCertPreview.category);
        closeCertPreview();
    }
}

// ==================== INTERESTS ====================

function loadInterests() {
    const interests = getUserInterests();
    renderInterests(interests);
}

function getUserInterests() {
    if (!currentUser) return [];
    const key = `interests_${currentUser.id}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveUserInterests(interests) {
    if (!currentUser) return;
    const key = `interests_${currentUser.id}`;
    localStorage.setItem(key, JSON.stringify(interests));
}

function renderInterests(interests) {
    const list = document.getElementById('interests-list');
    list.innerHTML = interests.map((interest, index) => `
        <div class="interest-tag">
            <span>${interest}</span>
            <button class="remove-btn" onclick="removeInterest(${index})">×</button>
        </div>
    `).join('');
}

function addInterest() {
    const input = document.getElementById('new-interest');
    const value = input.value.trim();
    
    if (!value) return;
    
    let interests = getUserInterests();
    if (!interests.includes(value)) {
        interests.push(value);
        saveUserInterests(interests);
        renderInterests(interests);
    }
    
    input.value = '';
}

function addSuggestedInterest(interest) {
    let interests = getUserInterests();
    if (!interests.includes(interest)) {
        interests.push(interest);
        saveUserInterests(interests);
        renderInterests(interests);
    }
}

function removeInterest(index) {
    let interests = getUserInterests();
    interests.splice(index, 1);
    saveUserInterests(interests);
    renderInterests(interests);
}

// ==================== SKILLS ====================

function loadSkills() {
    const skills = getUserSkills();
    renderSkills(skills);
}

function getUserSkills() {
    if (!currentUser) return [];
    const key = `skills_${currentUser.id}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveUserSkills(skills) {
    if (!currentUser) return;
    const key = `skills_${currentUser.id}`;
    localStorage.setItem(key, JSON.stringify(skills));
}

function renderSkills(skills) {
    const list = document.getElementById('skills-list');
    list.innerHTML = skills.map((skill, index) => `
        <div class="skill-item">
            <span class="skill-name">${skill.name}</span>
            <div class="skill-bar">
                <div class="skill-fill ${skill.level}"></div>
            </div>
            <span class="skill-level">${skill.level}</span>
            <button class="skill-remove" onclick="removeSkill(${index})">×</button>
        </div>
    `).join('');
}

function addSkill() {
    const nameInput = document.getElementById('new-skill-name');
    const levelSelect = document.getElementById('new-skill-level');
    
    const name = nameInput.value.trim();
    const level = levelSelect.value;
    
    if (!name) return;
    
    let skills = getUserSkills();
    skills.push({ name, level });
    saveUserSkills(skills);
    renderSkills(skills);
    
    nameInput.value = '';
    levelSelect.value = 'beginner';
}

function removeSkill(index) {
    let skills = getUserSkills();
    skills.splice(index, 1);
    saveUserSkills(skills);
    renderSkills(skills);
}

// ==================== PROJECTS ====================

function loadProjects() {
    const projects = getUserProjects();
    renderProjects(projects);
}

function getUserProjects() {
    if (!currentUser) return [];
    const key = `projects_${currentUser.id}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveUserProjects(projects) {
    if (!currentUser) return;
    const key = `projects_${currentUser.id}`;
    localStorage.setItem(key, JSON.stringify(projects));
}

function renderProjects(projects) {
    const list = document.getElementById('projects-list');
    
    if (projects.length === 0) {
        list.innerHTML = '<p style="color: var(--gray-400); text-align: center; padding: 20px;">No projects yet. Add your first project!</p>';
        return;
    }
    
    list.innerHTML = projects.map((project, index) => `
        <div class="project-card">
            <div class="project-image">
                ${project.image ? `<img src="${project.image}" alt="${project.title}">` : '📁'}
            </div>
            <div class="project-info">
                <h4>${project.title}</h4>
                <p>${project.description || 'No description'}</p>
                <div class="project-tech">
                    ${(project.tech || '').split(',').filter(t => t.trim()).map(t => `<span>${t.trim()}</span>`).join('')}
                </div>
                <div class="project-actions">
                    ${project.link ? `<button class="btn-view" onclick="window.open('${project.link}', '_blank')">🔗 View</button>` : ''}
                    <button class="btn-delete" onclick="deleteProject(${index})">🗑️</button>
                </div>
            </div>
        </div>
    `).join('');
}

function openAddProject() {
    document.getElementById('project-modal').classList.remove('hidden');
    document.getElementById('project-form').reset();
    document.getElementById('project-image-preview').innerHTML = '📷 Click to upload image';
    currentProjectImage = null;
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.add('hidden');
}

function previewProjectImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        currentProjectImage = e.target.result;
        document.getElementById('project-image-preview').innerHTML = `<img src="${currentProjectImage}" alt="Preview">`;
    };
    reader.readAsDataURL(file);
}

function saveProject(event) {
    event.preventDefault();
    
    const project = {
        id: Date.now(),
        title: document.getElementById('project-title').value,
        description: document.getElementById('project-description').value,
        tech: document.getElementById('project-tech').value,
        link: document.getElementById('project-link').value,
        image: currentProjectImage,
        date: new Date().toISOString()
    };
    
    let projects = getUserProjects();
    projects.unshift(project);
    saveUserProjects(projects);
    renderProjects(projects);
    closeProjectModal();
}

function deleteProject(index) {
    if (confirm('Are you sure you want to delete this project?')) {
        let projects = getUserProjects();
        projects.splice(index, 1);
        saveUserProjects(projects);
        renderProjects(projects);
    }
}

// ==================== EDIT PROFILE ====================

function openEditProfile() {
    document.getElementById('edit-profile-modal').classList.remove('hidden');
    document.getElementById('edit-name').value = currentUser.name || '';
    document.getElementById('edit-school').value = currentUser.school || '';
    document.getElementById('edit-bio').value = currentUser.bio || '';
}

function closeEditProfile() {
    document.getElementById('edit-profile-modal').classList.add('hidden');
}

function saveProfile(event) {
    event.preventDefault();
    
    currentUser.name = document.getElementById('edit-name').value;
    currentUser.school = document.getElementById('edit-school').value;
    currentUser.bio = document.getElementById('edit-bio').value;
    
    saveUserData();
    updateUserDisplay();
    loadProfileData();
    closeEditProfile();
}

function saveUserData() {
    localStorage.setItem('edu_current_user', JSON.stringify(currentUser));
    
    // Update in users list
    let users = JSON.parse(localStorage.getItem('edu_users') || '[]');
    const index = users.findIndex(u => u.id === currentUser.id);
    if (index !== -1) {
        users[index] = currentUser;
        localStorage.setItem('edu_users', JSON.stringify(users));
    }
}
