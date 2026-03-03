document.addEventListener('DOMContentLoaded', function () {
    // if (!isUserLoggedIn()) {
    //     window.location.href = 'index.html';
    //     return;
    // }

    const calendarEl = document.getElementById('fertilityCalendar');
    const monthDisplay = document.getElementById('currentMonthYear');
    let currentDate = new Date();

    function renderCalendar(date) {
        calendarEl.innerHTML = '';
        const year = date.getFullYear();
        const month = date.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startDay = firstDay.getDay();

        monthDisplay.textContent = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

        // Day headers
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayNames.forEach(day => {
            const header = document.createElement('div');
            header.className = 'day-header';
            header.textContent = day;
            calendarEl.appendChild(header);
        });

        // Blank days
        for (let i = 0; i < startDay; i++) {
            const blank = document.createElement('div');
            calendarEl.appendChild(blank);
        }

        // Days
        for (let i = 1; i <= daysInMonth; i++) {
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            dayEl.textContent = i;

            // Dummy logic for demonstration
            if (i >= 5 && i <= 9) dayEl.classList.add('is-period'); // Example period
            if (i >= 12 && i <= 16) dayEl.classList.add('is-fertile'); // Example fertile
            if (i === 14) dayEl.classList.add('is-ovulation'); // Example ovulation

            calendarEl.appendChild(dayEl);
        }
    }

    renderCalendar(currentDate);

    document.getElementById('prevMonth').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });

    // Log Form Handler
    document.getElementById('fertilityLogForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Fertility log saved successfully!', 'success');
        e.target.reset();
    });
});
