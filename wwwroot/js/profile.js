// Profile & Settings JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) { window.location.href = 'index.html'; return; }

    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Load user data into forms
    loadUserProfile();

    // Profile form submission
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const updatedData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                birthdate: document.getElementById('birthdate').value,
                bio: document.getElementById('bio').value
            };

            // Update localStorage
            const currentData = getUserData();
            const newData = { ...currentData, ...updatedData, name: `${updatedData.firstName} ${updatedData.lastName}` };
            localStorage.setItem('userData', JSON.stringify(newData));

            showNotification('Profile updated successfully!', 'success');
        });
    }

    // Cycle form submission
    const cycleForm = document.getElementById('cycleForm');
    if (cycleForm) {
        cycleForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const cycleData = {
                avgCycleLength: document.getElementById('avgCycleLength').value,
                avgPeriodLength: document.getElementById('avgPeriodLength').value,
                lastPeriod: document.getElementById('lastPeriod').value
            };

            // Update localStorage
            const currentData = getUserData();
            const newData = { ...currentData, cycleInfo: cycleData };
            localStorage.setItem('userData', JSON.stringify(newData));

            showNotification('Cycle information updated!', 'success');
        });
    }

    // Password form submission
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (newPassword !== confirmPassword) {
                showNotification('Passwords do not match!', 'error');
                return;
            }

            if (newPassword.length < 8) {
                showNotification('Password must be at least 8 characters!', 'error');
                return;
            }

            // In real app, this would be an API call
            showNotification('Password updated successfully!', 'success');
            passwordForm.reset();
        });
    }

    // Delete account form
    const deleteAccountForm = document.getElementById('deleteAccountForm');
    if (deleteAccountForm) {
        deleteAccountForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const confirmText = document.getElementById('deleteConfirm').value;

            if (confirmText === 'DELETE') {
                // Clear all data
                localStorage.clear();
                showNotification('Account deleted. Redirecting...', 'info');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                showNotification('Please type DELETE to confirm', 'error');
            }
        });
    }
});

// Load user profile data
function loadUserProfile() {
    const userData = getUserData();

    if (userData.firstName) document.getElementById('firstName').value = userData.firstName;
    if (userData.lastName) document.getElementById('lastName').value = userData.lastName;
    if (userData.email) document.getElementById('email').value = userData.email;
    if (userData.birthdate) document.getElementById('birthdate').value = userData.birthdate;
    if (userData.bio) document.getElementById('bio').value = userData.bio;

    // Load cycle info
    if (userData.cycleInfo) {
        if (userData.cycleInfo.avgCycleLength) {
            document.getElementById('avgCycleLength').value = userData.cycleInfo.avgCycleLength;
        }
        if (userData.cycleInfo.avgPeriodLength) {
            document.getElementById('avgPeriodLength').value = userData.cycleInfo.avgPeriodLength;
        }
        if (userData.cycleInfo.lastPeriod) {
            document.getElementById('lastPeriod').value = userData.cycleInfo.lastPeriod;
        }
    }
}

// Export data function
function exportData(format) {
    const allData = {
        userData: getUserData(),
        periodLogs: JSON.parse(localStorage.getItem('periodLogs') || '[]'),
        symptomLogs: JSON.parse(localStorage.getItem('symptomLogs') || '[]'),
        moodLogs: JSON.parse(localStorage.getItem('moodLogs') || '[]'),
        communityPosts: JSON.parse(localStorage.getItem('communityPosts') || '[]')
    };

    if (format === 'json') {
        const dataStr = JSON.stringify(allData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `perioda-data-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        showNotification('Data exported as JSON!', 'success');
    } else if (format === 'csv') {
        // Simple CSV export for period logs
        const periodLogs = JSON.parse(localStorage.getItem('periodLogs') || '[]');
        let csv = 'Date,Flow,Notes\n';
        periodLogs.forEach(log => {
            csv += `${log.date},${log.flow},${log.notes || ''}\n`;
        });

        const dataBlob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `perioda-period-logs-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        showNotification('Period logs exported as CSV!', 'success');
    }
}

// Clear all data
function clearAllData() {
    if (confirm('Are you sure you want to clear all your data? This cannot be undone.')) {
        localStorage.removeItem('periodLogs');
        localStorage.removeItem('symptomLogs');
        localStorage.removeItem('moodLogs');
        localStorage.removeItem('communityPosts');
        showNotification('All data cleared!', 'success');
        setTimeout(() => {
            window.location.reload();
        }, 1500);
    }
}

// Export functions
window.exportData = exportData;
window.clearAllData = clearAllData;
