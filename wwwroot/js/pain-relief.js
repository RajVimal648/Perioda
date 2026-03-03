// Pain Relief JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) { window.location.href = 'index.html'; return; }

    const userData = getUserData();
    const userNameElement = document.getElementById('userName');
    if (userNameElement && userData.name) {
        userNameElement.textContent = userData.name.split(' ')[0];
    }

    // Pain level slider
    const painSlider = document.getElementById('painLevel');
    const painLevelValue = document.getElementById('painLevelValue');

    if (painSlider && painLevelValue) {
        painSlider.addEventListener('input', function () {
            painLevelValue.textContent = this.value;
        });
    }

    // Log pain form
    const logPainForm = document.getElementById('logPainForm');
    if (logPainForm) {
        logPainForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const painLog = {
                date: new Date().toISOString(),
                level: document.getElementById('painLevel').value,
                location: document.getElementById('painLocation').value,
                reliefMethod: document.getElementById('reliefMethod').value,
                notes: document.getElementById('painNotes').value
            };

            // Save to localStorage
            let painLogs = JSON.parse(localStorage.getItem('painLogs') || '[]');
            painLogs.unshift(painLog);
            localStorage.setItem('painLogs', JSON.stringify(painLogs));

            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('logPainModal'));
            modal.hide();

            showNotification('Pain log saved successfully!', 'success');
            logPainForm.reset();
        });
    }
});

function markAsUsed(method) {
    showNotification(`Marked "${method}" as used. Hope you feel better!`, 'success');

    // Save to usage history
    let usageHistory = JSON.parse(localStorage.getItem('reliefUsage') || '[]');
    usageHistory.unshift({
        method: method,
        date: new Date().toISOString()
    });
    localStorage.setItem('reliefUsage', JSON.stringify(usageHistory));
}

window.markAsUsed = markAsUsed;
