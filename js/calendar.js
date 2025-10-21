// Events Calendar Functionality
document.addEventListener('DOMContentLoaded', function() {
    const calendarDays = document.getElementById('calendarDays');
    const currentMonthElement = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const eventsContainer = document.querySelector('.events-container');
    
    if (!calendarDays) return;
    
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    // Sample events data
    const events = [
        {
            id: 1,
            title: 'Web Development Workshop',
            date: new Date(currentYear, currentMonth, 15),
            time: '10:00 AM - 12:00 PM',
            location: 'Online'
        },
        {
            id: 2,
            title: 'Data Science Seminar',
            date: new Date(currentYear, currentMonth, 20),
            time: '2:00 PM - 4:00 PM',
            location: 'Main Campus'
        },
        {
            id: 3,
            title: 'Career Guidance Session',
            date: new Date(currentYear, currentMonth, 25),
            time: '11:00 AM - 1:00 PM',
            location: 'Career Center'
        },
        {
            id: 4,
            title: 'Graphic Design Competition',
            date: new Date(currentYear, currentMonth, 28),
            time: '9:00 AM - 5:00 PM',
            location: 'Arts Building'
        }
    ];
    
    // Function to render the calendar
    function renderCalendar(month, year) {
        // Update current month display
        const monthNames = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        
        currentMonthElement.textContent = `${monthNames[month]} ${year}`;
        
        // Clear previous calendar days
        calendarDays.innerHTML = '';
        
        // Get first day of month and number of days in month
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.classList.add('calendar-day', 'empty');
            calendarDays.appendChild(emptyDay);
        }
        
        // Add cells for each day of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = day;
            
            // Check if this day has any events
            const dayEvents = events.filter(event => {
                const eventDate = event.date;
                return eventDate.getDate() === day && 
                       eventDate.getMonth() === month && 
                       eventDate.getFullYear() === year;
            });
            
            if (dayEvents.length > 0) {
                dayElement.classList.add('event');
                
                // Add click event to show events for this day
                dayElement.addEventListener('click', function() {
                    showEventsForDay(dayEvents);
                });
            }
            
            // Highlight current day
            const today = new Date();
            if (day === today.getDate() && 
                month === today.getMonth() && 
                year === today.getFullYear()) {
                dayElement.classList.add('active');
            }
            
            calendarDays.appendChild(dayElement);
        }
        
        // Display upcoming events
        displayUpcomingEvents();
    }
    
    // Function to display upcoming events
    function displayUpcomingEvents() {
        if (!eventsContainer) return;
        
        // Clear previous events
        eventsContainer.innerHTML = '';
        
        // Filter events for the current month and future dates
        const upcomingEvents = events
            .filter(event => {
                const eventDate = event.date;
                return (eventDate.getMonth() === currentMonth && 
                        eventDate.getFullYear() === currentYear && 
                        eventDate.getDate() >= currentDate.getDate()) ||
                       (eventDate.getMonth() > currentMonth && 
                        eventDate.getFullYear() === currentYear) ||
                       (eventDate.getFullYear() > currentYear);
            })
            .sort((a, b) => a.date - b.date)
            .slice(0, 5); // Show only next 5 events
        
        if (upcomingEvents.length === 0) {
            eventsContainer.innerHTML = '<p>No upcoming events scheduled.</p>';
            return;
        }
        
        // Create event items
        upcomingEvents.forEach(event => {
            const eventItem = document.createElement('div');
            eventItem.classList.add('event-item');
            
            const eventDate = event.date;
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            
            eventItem.innerHTML = `
                <div class="event-date">
                    <i class="far fa-calendar-alt"></i>
                    <span>${dayNames[eventDate.getDay()]}, ${monthNames[eventDate.getMonth()]} ${eventDate.getDate()}, ${eventDate.getFullYear()}</span>
                </div>
                <h4>${event.title}</h4>
                <p>Join us for this exciting event and expand your knowledge.</p>
                <div class="event-meta">
                    <span><i class="far fa-clock"></i> ${event.time}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                </div>
            `;
            
            eventsContainer.appendChild(eventItem);
        });
    }
    
    // Function to show events for a specific day
    function showEventsForDay(dayEvents) {
        if (!eventsContainer) return;
        
        // Clear previous events
        eventsContainer.innerHTML = '';
        
        if (dayEvents.length === 0) {
            eventsContainer.innerHTML = '<p>No events scheduled for this day.</p>';
            return;
        }
        
        // Create event items for the selected day
        dayEvents.forEach(event => {
            const eventItem = document.createElement('div');
            eventItem.classList.add('event-item');
            
            const eventDate = event.date;
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            
            eventItem.innerHTML = `
                <div class="event-date">
                    <i class="far fa-calendar-alt"></i>
                    <span>${dayNames[eventDate.getDay()]}, ${monthNames[eventDate.getMonth()]} ${eventDate.getDate()}, ${eventDate.getFullYear()}</span>
                </div>
                <h4>${event.title}</h4>
                <p>Join us for this exciting event and expand your knowledge.</p>
                <div class="event-meta">
                    <span><i class="far fa-clock"></i> ${event.time}</span>
                    <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                </div>
            `;
            
            eventsContainer.appendChild(eventItem);
        });
    }
    
    // Event listeners for month navigation
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar(currentMonth, currentYear);
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar(currentMonth, currentYear);
        });
    }
    
    // Initialize calendar
    renderCalendar(currentMonth, currentYear);
});