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

    const pcosForm = document.getElementById('pcosLogForm');
    if (pcosForm) {
        pcosForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, gather data here
            const modal = bootstrap.Modal.getInstance(document.getElementById('logPcosModal'));
            modal.hide();
            showNotification('PCOS log entry saved!', 'success');
            pcosForm.reset();
        });
    }
});
