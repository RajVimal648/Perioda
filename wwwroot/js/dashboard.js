// ============================================
// DASHBOARD JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // CHECK AUTHENTICATION
    // ============================================
    // Auth check removed for direct access
    // if (!isUserLoggedIn()) {
    //     window.location.href = 'index.html';
    //     return;
    // }

    // ============================================
    // LOAD USER DATA
    // ============================================
    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    const welcomeNameElement = document.getElementById('welcomeName');

    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    if (welcomeNameElement && userData.name) {
        welcomeNameElement.textContent = userData.name.split(' ')[0];
    }

    // ============================================
    // GENERATE CALENDAR
    // ============================================
    generateCalendar();

    // ============================================
    // MOOD SELECTOR
    // ============================================
    const moodButtons = document.querySelectorAll('.mood-btn');
    moodButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            moodButtons.forEach(b => b.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Get mood value
            const mood = this.dataset.mood;

            // Save mood (in real app, this would be an API call)
            saveMood(mood);

            // Show notification
            showNotification(`Mood logged: ${this.title}`, 'success');
        });
    });

});

// ============================================
// CALENDAR GENERATION
// ============================================
function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();

    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    // Sample cycle data (in real app, this would come from API)
    const cycleData = {
        periodDays: [5, 6, 7, 8, 9], // Days of current month with period
        fertileDays: [15, 16, 17, 18, 19], // Fertile window
        predictedPeriodDays: [33, 34, 35] // Next predicted period (will be in next month)
    };

    calendarGrid.innerHTML = '';

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        const dayElement = createCalendarDay(day, 'other-month');
        calendarGrid.appendChild(dayElement);
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        let classes = [];

        // Check if today
        if (day === currentDay) {
            classes.push('today');
        }

        // Check if period day
        if (cycleData.periodDays.includes(day)) {
            classes.push('period-day', 'has-log');
        }

        // Check if fertile day
        if (cycleData.fertileDays.includes(day)) {
            classes.push('fertile-day');
        }

        const dayElement = createCalendarDay(day, classes.join(' '));
        calendarGrid.appendChild(dayElement);
    }

    // Next month days to fill the grid
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells; // 6 rows × 7 days

    for (let day = 1; day <= remainingCells; day++) {
        let classes = ['other-month'];

        // Check if predicted period day
        if (cycleData.predictedPeriodDays.includes(day)) {
            classes.push('predicted-day');
        }

        const dayElement = createCalendarDay(day, classes.join(' '));
        calendarGrid.appendChild(dayElement);
    }
}

function createCalendarDay(day, classes = '') {
    const dayElement = document.createElement('div');
    dayElement.className = `calendar-day ${classes}`;
    dayElement.textContent = day;

    // Add click handler
    dayElement.addEventListener('click', function () {
        if (!this.classList.contains('other-month')) {
            handleDayClick(day);
        }
    });

    return dayElement;
}

function handleDayClick(day) {
    // In real app, this would open a modal to log data for that day
    console.log(`Clicked on day ${day}`);
    showNotification(`View/edit data for day ${day}`, 'info');
}

// ============================================
// MOOD TRACKING
// ============================================
function saveMood(mood) {
    const today = new Date().toISOString().split('T')[0];

    // Get existing mood data
    let moodData = JSON.parse(localStorage.getItem('moodData') || '{}');

    // Save today's mood
    moodData[today] = {
        mood: mood,
        timestamp: new Date().toISOString()
    };

    // Store back to localStorage
    localStorage.setItem('moodData', JSON.stringify(moodData));

    // Update activity feed
    updateActivityFeed('mood', mood);
}

// ============================================
// ACTIVITY FEED
// ============================================
function updateActivityFeed(type, value) {
    // In real app, this would update the activity list
    console.log(`Activity logged: ${type} - ${value}`);
}

// ============================================
// LOAD SAVED MOOD FOR TODAY
// ============================================
function loadTodaysMood() {
    const today = new Date().toISOString().split('T')[0];
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');

    if (moodData[today]) {
        const savedMood = moodData[today].mood;
        const moodButton = document.querySelector(`.mood-btn[data-mood="${savedMood}"]`);
        if (moodButton) {
            moodButton.classList.add('active');
        }
    }
}

// Load today's mood when page loads
setTimeout(loadTodaysMood, 100);

// ============================================
// CYCLE CALCULATIONS
// ============================================
function calculateNextPeriod() {
    // Sample calculation (in real app, this would use actual cycle data)
    const lastPeriodStart = new Date(2026, 0, 5); // Jan 5, 2026
    const averageCycleLength = 28;

    const nextPeriod = new Date(lastPeriodStart);
    nextPeriod.setDate(nextPeriod.getDate() + averageCycleLength);

    const today = new Date();
    const daysUntil = Math.ceil((nextPeriod - today) / (1000 * 60 * 60 * 24));

    return {
        date: nextPeriod,
        daysUntil: daysUntil
    };
}

function calculateCurrentCycleDay() {
    // Sample calculation
    const lastPeriodStart = new Date(2026, 0, 5);
    const today = new Date();
    const daysSinceStart = Math.ceil((today - lastPeriodStart) / (1000 * 60 * 60 * 24));

    return daysSinceStart;
}

function getCyclePhase(cycleDay) {
    if (cycleDay <= 5) return 'Menstrual';
    if (cycleDay <= 13) return 'Follicular';
    if (cycleDay <= 17) return 'Ovulation';
    return 'Luteal';
}

// ============================================
// CHART INITIALIZATION (for future use)
// ============================================
function initializeCharts() {
    // This will be used when we add Chart.js for insights page
    console.log('Charts initialized');
}

// ============================================
// NOTIFICATIONS & REMINDERS
// ============================================
function checkReminders() {
    // Check if user needs to log today's data
    const today = new Date().toISOString().split('T')[0];
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');

    if (!moodData[today]) {
        // Show reminder notification
        setTimeout(() => {
            showNotification('Don\'t forget to log your mood today!', 'info');
        }, 2000);
    }
}

// Check reminders on page load
setTimeout(checkReminders, 3000);

// ============================================
// QUICK LOG MODAL HANDLERS
// ============================================
document.addEventListener('click', function (e) {
    if (e.target.dataset.logType === 'mood') {
        // Focus on mood selector
        setTimeout(() => {
            const moodSelector = document.querySelector('.mood-selector');
            if (moodSelector) {
                moodSelector.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 300);
    }
});

// ============================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ============================================
window.generateCalendar = generateCalendar;
window.saveMood = saveMood;
window.calculateNextPeriod = calculateNextPeriod;
window.calculateCurrentCycleDay = calculateCurrentCycleDay;
window.getCyclePhase = getCyclePhase;
