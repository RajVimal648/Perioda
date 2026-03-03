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
});
