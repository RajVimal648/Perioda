// ============================================
// TRACKER PAGE JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function () {

    // Check authentication
    // Check authentication - Disabled for explicit access
    // if (!isUserLoggedIn()) {
    //    window.location.href = 'index.html';
    //    return;
    // }

    // Load user data
    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Initialize calendar
    let currentDate = new Date();
    generateTrackerCalendar(currentDate);

    // Month navigation
    document.getElementById('prevMonth')?.addEventListener('click', function () {
        currentDate.setMonth(currentDate.getMonth() - 1);
        generateTrackerCalendar(currentDate);
    });

    document.getElementById('nextMonth')?.addEventListener('click', function () {
        currentDate.setMonth(currentDate.getMonth() + 1);
        generateTrackerCalendar(currentDate);
    });

    // Set today's date as default in modal
    const periodDateInput = document.getElementById('periodDate');
    if (periodDateInput) {
        periodDateInput.valueAsDate = new Date();
    }

    // Handle log type change
    const logTypeRadios = document.querySelectorAll('input[name="logType"]');
    const flowSection = document.getElementById('flowSection');

    logTypeRadios.forEach(radio => {
        radio.addEventListener('change', function () {
            if (this.value === 'end') {
                flowSection.style.display = 'none';
            } else {
                flowSection.style.display = 'block';
            }
        });
    });

    // Handle form submission
    const logPeriodForm = document.getElementById('logPeriodForm');
    if (logPeriodForm) {
        logPeriodForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const logType = document.querySelector('input[name="logType"]:checked').value;
            const date = document.getElementById('periodDate').value;
            const flow = document.querySelector('input[name="flowIntensity"]:checked')?.value;
            const notes = document.getElementById('periodNotes').value;

            // Save to localStorage (in real app, this would be an API call)
            savePeriodLog({
                type: logType,
                date: date,
                flow: flow,
                notes: notes,
                timestamp: new Date().toISOString()
            });

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('logPeriodModal'));
            modal.hide();

            // Show success notification
            showNotification(`Period ${logType} logged successfully!`, 'success');

            // Refresh calendar
            generateTrackerCalendar(currentDate);

            // Reset form
            logPeriodForm.reset();
            periodDateInput.valueAsDate = new Date();
        });
    }

});

// ============================================
// CALENDAR GENERATION FOR TRACKER
// ============================================
function generateTrackerCalendar(date) {
    const calendarGrid = document.getElementById('trackerCalendar');
    const monthYearDisplay = document.getElementById('currentMonthYear');

    if (!calendarGrid) return;

    const year = date.getFullYear();
    const month = date.getMonth();
    const today = new Date();

    // Update month/year display
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    if (monthYearDisplay) {
        monthYearDisplay.textContent = `${monthNames[month]} ${year}`;
    }

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Sample cycle data (in real app, load from localStorage/API)
    const periodData = getPeriodData();

    calendarGrid.innerHTML = '';

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        const dayElement = createTrackerDay(day, 'other-month', year, month - 1);
        calendarGrid.appendChild(dayElement);
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        let classes = [];

        // Check if today
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            classes.push('today');
        }

        // Check period data
        if (periodData.periodDays.includes(dateStr)) {
            classes.push('period-day', 'has-log');
        }

        if (periodData.fertileDays.includes(dateStr)) {
            classes.push('fertile-day');
        }

        if (periodData.ovulationDays.includes(dateStr)) {
            classes.push('ovulation-day');
        }

        if (periodData.predictedDays.includes(dateStr)) {
            classes.push('predicted-day');
        }

        const dayElement = createTrackerDay(day, classes.join(' '), year, month, dateStr);
        calendarGrid.appendChild(dayElement);
    }

    // Next month days
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells;

    for (let day = 1; day <= remainingCells; day++) {
        const dayElement = createTrackerDay(day, 'other-month', year, month + 1);
        calendarGrid.appendChild(dayElement);
    }
}

function createTrackerDay(day, classes = '', year, month, dateStr = '') {
    const dayElement = document.createElement('div');
    dayElement.className = `calendar-day ${classes}`;
    dayElement.textContent = day;

    if (dateStr) {
        dayElement.dataset.date = dateStr;
    }

    // Add click handler
    if (!classes.includes('other-month')) {
        dayElement.addEventListener('click', function () {
            handleTrackerDayClick(this.dataset.date);
        });
    }

    return dayElement;
}

function handleTrackerDayClick(dateStr) {
    // Open modal with pre-filled date
    const periodDateInput = document.getElementById('periodDate');
    if (periodDateInput) {
        periodDateInput.value = dateStr;
    }

    const modal = new bootstrap.Modal(document.getElementById('logPeriodModal'));
    modal.show();
}

// ============================================
// PERIOD DATA MANAGEMENT
// ============================================
function getPeriodData() {
    // In real app, this would fetch from API
    // For now, return sample data
    const storedData = localStorage.getItem('periodData');

    if (storedData) {
        return JSON.parse(storedData);
    }

    // Default sample data
    return {
        periodDays: [
            '2026-01-05', '2026-01-06', '2026-01-07', '2026-01-08', '2026-01-09',
            '2025-12-08', '2025-12-09', '2025-12-10', '2025-12-11', '2025-12-12'
        ],
        fertileDays: [
            '2026-01-15', '2026-01-16', '2026-01-17', '2026-01-18', '2026-01-19'
        ],
        ovulationDays: ['2026-01-17'],
        predictedDays: [
            '2026-02-03', '2026-02-04', '2026-02-05', '2026-02-06', '2026-02-07'
        ]
    };
}

function savePeriodLog(logData) {
    // Get existing logs
    let periodLogs = JSON.parse(localStorage.getItem('periodLogs') || '[]');

    // Add new log
    periodLogs.push(logData);

    // Save back to localStorage
    localStorage.setItem('periodLogs', JSON.stringify(periodLogs));

    // Update period data
    updatePeriodData(logData);
}

function updatePeriodData(logData) {
    let periodData = getPeriodData();

    if (logData.type === 'start') {
        // Add to period days
        if (!periodData.periodDays.includes(logData.date)) {
            periodData.periodDays.push(logData.date);
        }
    }

    // Save updated data
    localStorage.setItem('periodData', JSON.stringify(periodData));
}

// ============================================
// CYCLE CALCULATIONS
// ============================================
function calculateCycleStats() {
    const periodData = getPeriodData();

    // Sort period days
    const sortedDays = periodData.periodDays.sort();

    // Find cycles
    const cycles = [];
    let currentCycle = [sortedDays[0]];

    for (let i = 1; i < sortedDays.length; i++) {
        const prevDate = new Date(sortedDays[i - 1]);
        const currDate = new Date(sortedDays[i]);
        const daysDiff = Math.floor((currDate - prevDate) / (1000 * 60 * 60 * 24));

        if (daysDiff <= 7) {
            // Same cycle
            currentCycle.push(sortedDays[i]);
        } else {
            // New cycle
            cycles.push(currentCycle);
            currentCycle = [sortedDays[i]];
        }
    }

    if (currentCycle.length > 0) {
        cycles.push(currentCycle);
    }

    // Calculate average cycle length
    let totalLength = 0;
    for (let i = 1; i < cycles.length; i++) {
        const prevCycleStart = new Date(cycles[i - 1][0]);
        const currCycleStart = new Date(cycles[i][0]);
        const cycleLength = Math.floor((currCycleStart - prevCycleStart) / (1000 * 60 * 60 * 24));
        totalLength += cycleLength;
    }

    const averageCycleLength = cycles.length > 1 ? Math.round(totalLength / (cycles.length - 1)) : 28;

    // Calculate average period duration
    const averageDuration = Math.round(
        cycles.reduce((sum, cycle) => sum + cycle.length, 0) / cycles.length
    );

    return {
        averageCycleLength,
        averageDuration,
        totalCycles: cycles.length
    };
}

// ============================================
// EXPORT FUNCTIONS
// ============================================
window.generateTrackerCalendar = generateTrackerCalendar;
window.getPeriodData = getPeriodData;
window.savePeriodLog = savePeriodLog;
window.calculateCycleStats = calculateCycleStats;
