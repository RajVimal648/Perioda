document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) {
    //     window.location.href = 'index.html';
    //     return;
    // }

    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Initialize Charts

    // Cycle History Chart
    const ctxCycle = document.getElementById('cycleChart').getContext('2d');
    new Chart(ctxCycle, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Cycle Length (Days)',
                data: [28, 29, 27, 28, 30, 28],
                borderColor: '#E85D9A',
                backgroundColor: 'rgba(232, 93, 154, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Symptoms Chart
    const ctxSym = document.getElementById('symptomsChart').getContext('2d');
    new Chart(ctxSym, {
        type: 'bar',
        data: {
            labels: ['Cramps', 'Headache', 'Bloating', 'Fatigue', 'Acne'],
            datasets: [{
                label: 'Occurrences',
                data: [12, 5, 8, 15, 6],
                backgroundColor: ['#FF6B9D', '#6C5CE7', '#00B8A9', '#FAB1A0', '#FD79A8']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Mood Chart
    const ctxMood = document.getElementById('moodChart').getContext('2d');
    new Chart(ctxMood, {
        type: 'doughnut',
        data: {
            labels: ['Happy', 'Sad', 'Irritable', 'Anxious', 'Calm'],
            datasets: [{
                data: [40, 10, 20, 15, 15],
                backgroundColor: ['#55EFC4', '#6C5CE7', '#E85D9A', '#FAB1A0', '#00B8A9']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
});
