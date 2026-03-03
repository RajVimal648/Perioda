// ============================================
// INSIGHTS PAGE JAVASCRIPT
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

    // Initialize charts
    initializeCycleLengthChart();
    initializeSymptomChart();
    initializeMoodChart();

    // Handle time range change
    const timeRangeInputs = document.querySelectorAll('input[name="timeRange"]');
    timeRangeInputs.forEach(input => {
        input.addEventListener('change', function () {
            updateChartsForTimeRange(this.value);
        });
    });

});

// ============================================
// CYCLE LENGTH TREND CHART
// ============================================
function initializeCycleLengthChart() {
    const ctx = document.getElementById('cycleLengthChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Cycle 1', 'Cycle 2', 'Cycle 3', 'Cycle 4', 'Cycle 5', 'Cycle 6'],
            datasets: [{
                label: 'Cycle Length (days)',
                data: [28, 29, 28, 27, 28, 28],
                borderColor: '#E85D9A',
                backgroundColor: 'rgba(232, 93, 154, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#E85D9A',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }, {
                label: 'Average (28 days)',
                data: [28, 28, 28, 28, 28, 28],
                borderColor: '#6C5CE7',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        family: 'Inter',
                        size: 14
                    },
                    bodyFont: {
                        family: 'Inter',
                        size: 13
                    },
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 24,
                    max: 32,
                    ticks: {
                        stepSize: 2,
                        font: {
                            family: 'Inter'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            family: 'Inter'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// SYMPTOM FREQUENCY CHART
// ============================================
function initializeSymptomChart() {
    const ctx = document.getElementById('symptomChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Cramps', 'Headache', 'Bloating', 'Fatigue', 'Mood Swings', 'Acne'],
            datasets: [{
                label: 'Frequency',
                data: [12, 8, 10, 15, 9, 6],
                backgroundColor: [
                    'rgba(232, 93, 154, 0.8)',
                    'rgba(108, 92, 231, 0.8)',
                    'rgba(0, 184, 169, 0.8)',
                    'rgba(255, 107, 157, 0.8)',
                    'rgba(162, 155, 254, 0.8)',
                    'rgba(85, 239, 196, 0.8)'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function (context) {
                            return 'Occurred ' + context.parsed.y + ' times';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 5,
                        font: {
                            family: 'Inter'
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            family: 'Inter'
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ============================================
// MOOD DISTRIBUTION CHART
// ============================================
function initializeMoodChart() {
    const ctx = document.getElementById('moodChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Happy', 'Energetic', 'Calm', 'Neutral', 'Tired', 'Sad', 'Anxious'],
            datasets: [{
                data: [25, 15, 20, 10, 12, 8, 10],
                backgroundColor: [
                    '#00B8A9',
                    '#55EFC4',
                    '#6C5CE7',
                    '#A29BFE',
                    '#FFD700',
                    '#FF6B9D',
                    '#E85D9A'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            family: 'Inter',
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return label + ': ' + percentage + '%';
                        }
                    }
                }
            }
        }
    });
}

// ============================================
// UPDATE CHARTS FOR TIME RANGE
// ============================================
function updateChartsForTimeRange(months) {
    // In a real app, this would fetch new data from the API
    // For now, we'll just show a notification
    showNotification(`Showing data for the past ${months} months`, 'info');

    // You would update the charts here with new data
    // Example:
    // cycleLengthChart.data.datasets[0].data = newData;
    // cycleLengthChart.update();
}

// ============================================
// EXPORT FUNCTIONS
// ============================================
window.initializeCycleLengthChart = initializeCycleLengthChart;
window.initializeSymptomChart = initializeSymptomChart;
window.initializeMoodChart = initializeMoodChart;
