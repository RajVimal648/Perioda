// ============================================
// SYMPTOMS PAGE JAVASCRIPT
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

    // Set today's date
    const symptomDateInput = document.getElementById('symptomDate');
    if (symptomDateInput) {
        symptomDateInput.valueAsDate = new Date();
        updateSummaryDate();
    }

    // Set current time
    const symptomTimeInput = document.getElementById('symptomTime');
    if (symptomTimeInput) {
        const now = new Date();
        symptomTimeInput.value = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    }

    // ============================================
    // MOOD SELECTION
    // ============================================
    const moodOptions = document.querySelectorAll('.mood-option');
    let selectedMood = null;

    moodOptions.forEach(option => {
        option.addEventListener('click', function () {
            // Remove active class from all
            moodOptions.forEach(opt => opt.classList.remove('active'));

            // Add active class to clicked
            this.classList.add('active');

            // Store selected mood
            selectedMood = this.dataset.mood;

            // Update summary
            updateSummaryMood();
        });
    });

    // ============================================
    // PAIN SCALE
    // ============================================
    const painSlider = document.getElementById('painLevel');
    const painValue = document.getElementById('painValue');

    if (painSlider && painValue) {
        painSlider.addEventListener('input', function () {
            painValue.textContent = this.value;
            updateSummaryPain();

            // Change color based on pain level
            if (this.value <= 2) {
                painValue.style.color = '#00B8A9';
            } else if (this.value <= 5) {
                painValue.style.color = '#FFD700';
            } else if (this.value <= 7) {
                painValue.style.color = '#FF6B9D';
            } else {
                painValue.style.color = '#E85D9A';
            }
        });
    }

    // ============================================
    // SYMPTOM CHECKBOXES
    // ============================================
    const symptomCheckboxes = document.querySelectorAll('input[name="symptoms"]');

    symptomCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            updateSummarySymptoms();
        });
    });

    // ============================================
    // DATE CHANGE
    // ============================================
    if (symptomDateInput) {
        symptomDateInput.addEventListener('change', function () {
            updateSummaryDate();
        });
    }

    // Load today's log if exists
    loadTodaysLog();

});

// ============================================
// UPDATE SUMMARY
// ============================================
function updateSummaryDate() {
    const dateInput = document.getElementById('symptomDate');
    const summaryDate = document.getElementById('summaryDate');

    if (dateInput && summaryDate) {
        const date = new Date(dateInput.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (date.toDateString() === today.toDateString()) {
            summaryDate.textContent = 'Today';
        } else {
            summaryDate.textContent = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        }
    }
}

function updateSummaryMood() {
    const summaryMood = document.getElementById('summaryMood');
    const activeMood = document.querySelector('.mood-option.active');

    if (summaryMood && activeMood) {
        const moodEmoji = activeMood.querySelector('.mood-emoji').textContent;
        const moodLabel = activeMood.querySelector('.mood-label').textContent;
        summaryMood.textContent = `${moodEmoji} ${moodLabel}`;
    }
}

function updateSummaryPain() {
    const painLevel = document.getElementById('painLevel');
    const summaryPain = document.getElementById('summaryPain');

    if (painLevel && summaryPain) {
        summaryPain.textContent = `${painLevel.value}/10`;
    }
}

function updateSummarySymptoms() {
    const checkedSymptoms = document.querySelectorAll('input[name="symptoms"]:checked');
    const summarySymptoms = document.getElementById('summarySymptoms');

    if (summarySymptoms) {
        if (checkedSymptoms.length === 0) {
            summarySymptoms.textContent = 'None selected';
        } else {
            const symptomLabels = Array.from(checkedSymptoms).map(cb => {
                return cb.nextElementSibling.querySelector('span').textContent;
            });
            summarySymptoms.textContent = symptomLabels.join(', ');
        }
    }
}

// ============================================
// SAVE SYMPTOM LOG
// ============================================
function saveSymptomLog() {
    const date = document.getElementById('symptomDate').value;
    const time = document.getElementById('symptomTime').value;
    const mood = document.querySelector('.mood-option.active')?.dataset.mood;
    const painLevel = document.getElementById('painLevel').value;
    const symptoms = Array.from(document.querySelectorAll('input[name="symptoms"]:checked'))
        .map(cb => cb.value);
    const notes = document.getElementById('symptomNotes').value;

    // Validation
    if (!date) {
        showNotification('Please select a date', 'error');
        return;
    }

    // Create log object
    const log = {
        date,
        time,
        mood,
        painLevel: parseInt(painLevel),
        symptoms,
        notes,
        timestamp: new Date().toISOString()
    };

    // Save to localStorage
    let symptomLogs = JSON.parse(localStorage.getItem('symptomLogs') || '[]');

    // Check if log for this date already exists
    const existingIndex = symptomLogs.findIndex(l => l.date === date);
    if (existingIndex >= 0) {
        symptomLogs[existingIndex] = log;
        showNotification('Symptom log updated successfully!', 'success');
    } else {
        symptomLogs.push(log);
        showNotification('Symptom log saved successfully!', 'success');
    }

    // Save to localStorage
    localStorage.setItem('symptomLogs', JSON.stringify(symptomLogs));

    // Update recent logs
    loadRecentLogs();
}

// ============================================
// LOAD TODAY'S LOG
// ============================================
function loadTodaysLog() {
    const today = new Date().toISOString().split('T')[0];
    const symptomLogs = JSON.parse(localStorage.getItem('symptomLogs') || '[]');
    const todaysLog = symptomLogs.find(log => log.date === today);

    if (todaysLog) {
        // Set date
        document.getElementById('symptomDate').value = todaysLog.date;

        // Set time
        if (todaysLog.time) {
            document.getElementById('symptomTime').value = todaysLog.time;
        }

        // Set mood
        if (todaysLog.mood) {
            const moodOption = document.querySelector(`.mood-option[data-mood="${todaysLog.mood}"]`);
            if (moodOption) {
                moodOption.click();
            }
        }

        // Set pain level
        if (todaysLog.painLevel !== undefined) {
            const painSlider = document.getElementById('painLevel');
            painSlider.value = todaysLog.painLevel;
            document.getElementById('painValue').textContent = todaysLog.painLevel;
        }

        // Set symptoms
        if (todaysLog.symptoms && todaysLog.symptoms.length > 0) {
            todaysLog.symptoms.forEach(symptom => {
                const checkbox = document.querySelector(`input[name="symptoms"][value="${symptom}"]`);
                if (checkbox) {
                    checkbox.checked = true;
                }
            });
        }

        // Set notes
        if (todaysLog.notes) {
            document.getElementById('symptomNotes').value = todaysLog.notes;
        }

        // Update summaries
        updateSummaryDate();
        updateSummaryMood();
        updateSummaryPain();
        updateSummarySymptoms();

        showNotification('Loaded today\'s log', 'info');
    }
}

// ============================================
// LOAD RECENT LOGS
// ============================================
function loadRecentLogs() {
    const symptomLogs = JSON.parse(localStorage.getItem('symptomLogs') || '[]');
    const recentLogsContainer = document.getElementById('recentLogs');

    if (!recentLogsContainer) return;

    // Sort by date (most recent first)
    const sortedLogs = symptomLogs.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Take only the 5 most recent
    const recentLogs = sortedLogs.slice(0, 5);

    if (recentLogs.length === 0) {
        recentLogsContainer.innerHTML = '<p class="text-muted text-center">No logs yet</p>';
        return;
    }

    // Generate HTML
    recentLogsContainer.innerHTML = recentLogs.map(log => {
        const date = new Date(log.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let dateLabel;
        const daysDiff = Math.floor((today - date) / (1000 * 60 * 60 * 24));

        if (daysDiff === 0) dateLabel = 'Today';
        else if (daysDiff === 1) dateLabel = 'Yesterday';
        else if (daysDiff < 7) dateLabel = `${daysDiff} days ago`;
        else dateLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        const moodEmoji = getMoodEmoji(log.mood);
        const moodLabel = log.mood ? log.mood.charAt(0).toUpperCase() + log.mood.slice(1) : 'Not set';
        const symptomsText = log.symptoms && log.symptoms.length > 0
            ? log.symptoms.join(', ').replace(/-/g, ' ')
            : 'No symptoms';

        return `
            <div class="recent-log-item">
                <div class="log-date">${dateLabel}</div>
                <div class="log-details">
                    <span class="log-mood">${moodEmoji} ${moodLabel}</span>
                    <span class="log-pain">Pain: ${log.painLevel}/10</span>
                </div>
                <div class="log-symptoms">${symptomsText}</div>
            </div>
        `;
    }).join('');
}

function getMoodEmoji(mood) {
    const moodEmojis = {
        happy: '😊',
        energetic: '⚡',
        calm: '😌',
        neutral: '😐',
        tired: '😴',
        sad: '😢',
        anxious: '😰',
        irritable: '😠'
    };
    return moodEmojis[mood] || '😐';
}

// Load recent logs on page load
setTimeout(loadRecentLogs, 100);

// ============================================
// EXPORT FUNCTIONS
// ============================================
window.saveSymptomLog = saveSymptomLog;
window.loadTodaysLog = loadTodaysLog;
window.loadRecentLogs = loadRecentLogs;
