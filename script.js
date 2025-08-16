// script.js
document.addEventListener('DOMContentLoaded', function() {
    // --- Navbar scroll effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'py-4');
            navbar.classList.remove('py-6'); // Adjust padding on scroll
        } else {
            navbar.classList.remove('scrolled', 'py-4');
            navbar.classList.add('py-6');
        }
    });

    // --- Mobile menu toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('hidden'); // Tailwind hide/show
        navLinks.classList.toggle('flex');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.add('hidden');
            navLinks.classList.remove('flex');
        });
    });

    // --- Hero Image Slider ---
    const heroImages = [
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
        'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
        'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2120&q=80' // Added one more image for better loop
    ];

    function createImageSlider() {
        const sliderTrack = document.querySelector('.slider-track');
        sliderTrack.innerHTML = ''; // Clear existing content to prevent duplication on re-init

        // Add original images
        heroImages.forEach(image => {
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.innerHTML = `<img src="${image}" alt="Fitness transformation">`;
            sliderTrack.appendChild(slide);
        });

        // Clone images to ensure seamless loop (at least 'n' more where n is number of images)
        heroImages.forEach(image => {
            const slide = document.createElement('div');
            slide.className = 'slide';
            slide.innerHTML = `<img src="${image}" alt="Fitness transformation">`;
            sliderTrack.appendChild(slide);
        });
    }

    // Initialize slider when page loads
    createImageSlider();


    // --- Coaches data and rendering ---
    const coaches = [
        { name: "Ayush Aryan", specialty: "Weight Loss & Nutrition", rating: 4.9, reviews: 128, price: "₹7,000/month", image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", phone: "+91 9876543210" },
        { name: "Prity Prajapati", specialty: "Strength Training", rating: 4.8, reviews: 95, price: "₹3,500/month", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", phone: "+91 9988776655" },
        { name: "Priya Singh", specialty: "Yoga & Flexibility", rating: 4.7, reviews: 87, price: "₹4,000/month", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2120&q=80", phone: "+91 9765432109" },
        { name: "ISHAN GATKAL", specialty: "Postpartum Fitness", rating: 4.9, reviews: 112, price: "₹6,000/month", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80", phone: "+91 9654321098" }
    ];

    const coachesContainer = document.querySelector('.coaches-container');

    function renderCoaches() {
        coachesContainer.innerHTML = ''; // Clear existing content
        coaches.forEach(coach => {
            const coachCard = document.createElement('div');
            coachCard.className = 'coach-card bg-white rounded-xl overflow-hidden shadow-md';
            coachCard.innerHTML = `
                <div class="coach-image h-48 overflow-hidden">
                    <img src="${coach.image}" alt="${coach.name}" class="w-full h-full object-cover">
                </div>
                <div class="p-6 text-center">
                    <h3 class="text-xl font-bold mb-2">${coach.name}</h3>
                    <p class="text-text-color mb-3">${coach.specialty}</p>
                    <div class="coach-rating flex justify-center items-center mb-3">
                        <span class="stars text-yellow-500 mr-2">
                            ${'★'.repeat(Math.floor(coach.rating))}${(coach.rating % 1) ? '☆' : ''}
                        </span>
                        <span class="text-sm text-text-color">(${coach.reviews} Reviews)</span>
                    </div>
                    <div class="coach-price text-2xl font-semibold mb-4">${coach.price}</div>
                    <a href="https://wa.me/${coach.phone.replace(/\D/g, '')}" target="_blank" class="contact-btn text-white py-2 px-6 rounded-full font-semibold inline-block">
                        <i class="fab fa-whatsapp mr-2"></i> Contact Now
                    </a>
                </div>
            `;
            coachesContainer.appendChild(coachCard);
        });
    }
    renderCoaches(); // Initial render of coaches

    // --- Map Markers & Gym List Interaction ---
    const gymMarkers = document.querySelectorAll('.map-marker');
    const gymItems = document.querySelectorAll('.gym-item');

    gymMarkers.forEach(marker => {
        marker.addEventListener('mouseenter', () => {
            const gymName = marker.dataset.gym;
            gymItems.forEach(item => {
                if (item.dataset.gym === gymName) {
                    item.classList.add('transform', 'translate-y-[-5px]', 'shadow-lg'); // Apply hover style
                } else {
                    item.classList.remove('transform', 'translate-y-[-5px]', 'shadow-lg');
                }
            });
        });
        marker.addEventListener('mouseleave', () => {
            gymItems.forEach(item => {
                item.classList.remove('transform', 'translate-y-[-5px]', 'shadow-lg');
            });
        });
    });

    gymItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const gymName = item.dataset.gym;
            gymMarkers.forEach(marker => {
                if (marker.dataset.gym === gymName) {
                    marker.classList.add('transform', 'translate-y-[-50%]', 'scale-150', 'bg-secondary-color'); // Apply hover style
                } else {
                    marker.classList.remove('transform', 'translate-y-[-50%]', 'scale-150', 'bg-secondary-color');
                }
            });
        });
        item.addEventListener('mouseleave', () => {
            gymMarkers.forEach(marker => {
                marker.classList.remove('transform', 'translate-y-[-50%]', 'scale-150', 'bg-secondary-color');
            });
        });
    });

    // --- Plans section "Buy Now" functionality (conceptual) ---
    document.querySelectorAll('.plan-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const planName = this.dataset.plan;
            showNotification(`You selected the "${planName}" plan! Redirecting to payment...`);
            // In a real application, you would redirect to a payment gateway
            // window.location.href = `payment.html?plan=${encodeURIComponent(planName)}`;
        });
    });

    // --- Food Tracker ---
    const calendarEl = document.getElementById('calendar');
    const currentMonthEl = document.getElementById('current-month');
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const selectedDateDisplay = document.getElementById('selected-date-display');
    const foodNameInput = document.getElementById('food-name-input');
    const foodCaloriesInput = document.getElementById('food-calories-input');
    const addFoodBtn = document.getElementById('add-food');
    const foodListEl = document.getElementById('food-list');
    const totalCaloriesEl = document.getElementById('total-calories');
    const clearLogBtn = document.getElementById('clear-log');
    const dailyTipEl = document.getElementById('daily-tip');

    let currentMonth = new Date(); // Represents the month currently displayed in the calendar
    let selectedDate = new Date(); // Represents the date selected by the user for food logging

    const foodLogs = JSON.parse(localStorage.getItem('foodLogs')) || {}; // Store food logs by date (YYYY-MM-DD)

    const healthTips = [
        "Stay hydrated! Drink at least 8 glasses of water a day.",
        "Eat a variety of fruits and vegetables for essential nutrients.",
        "Aim for at least 30 minutes of moderate exercise most days of the week.",
        "Prioritize sleep; it's crucial for recovery and overall health.",
        "Practice mindful eating: pay attention to your body's hunger and fullness cues.",
        "Incorporate strength training to build muscle and boost metabolism.",
        "Limit processed foods and sugary drinks.",
        "Find an activity you enjoy to make exercise sustainable.",
        "Listen to your body and rest when needed.",
        "Don't be afraid to seek professional guidance from a coach or nutritionist."
    ];

    function displayDailyTip() {
        const randomIndex = Math.floor(Math.random() * healthTips.length);
        dailyTipEl.textContent = healthTips[randomIndex];
    }

    function formatDate(date) {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function renderCalendar() {
        calendarEl.innerHTML = '';
        currentMonthEl.textContent = currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' });

        const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
        const lastDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);
        const daysInMonth = lastDayOfMonth.getDate();
        const firstDayOfWeek = firstDayOfMonth.getDay(); // 0 for Sunday, 1 for Monday...

        // Add day headers (Sun, Mon, Tue...)
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const dayHeaderDiv = document.createElement('div');
            dayHeaderDiv.className = 'day-header text-center font-semibold text-sm py-2';
            dayHeaderDiv.textContent = day;
            calendarEl.appendChild(dayHeaderDiv);
        });

        // Fill in leading empty days
        for (let i = 0; i < firstDayOfWeek; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'day p-2 text-center rounded-lg';
            calendarEl.appendChild(emptyDay);
        }

        // Fill in days of the month
        for (let i = 1; i <= daysInMonth; i++) {
            const day = document.createElement('div');
            day.className = 'day relative p-2 text-center rounded-lg cursor-pointer flex items-center justify-center';
            day.textContent = i;
            day.dataset.date = formatDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i));

            // Highlight today
            if (new Date().toDateString() === new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i).toDateString()) {
                day.classList.add('today');
            }

            // Highlight selected day
            if (selectedDate && day.dataset.date === formatDate(selectedDate)) {
                day.classList.add('selected');
            }

            // Mark days with food
            if (foodLogs[day.dataset.date] && foodLogs[day.dataset.date].length > 0) {
                day.classList.add('has-food');
            }

            day.addEventListener('click', function() {
                selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), parseInt(this.textContent));
                renderCalendar(); // Re-render calendar to update selected day highlight
                renderFoodLog(); // Render food log for the newly selected date
            });
            calendarEl.appendChild(day);
        }
    }

    function renderFoodLog() {
        foodListEl.innerHTML = '';
        const currentDayFormatted = formatDate(selectedDate);
        selectedDateDisplay.textContent = selectedDate.toDateString();

        const dailyLog = foodLogs[currentDayFormatted] || [];
        let totalCalories = 0;

        if (dailyLog.length === 0) {
            const noFoodItem = document.createElement('li');
            noFoodItem.className = 'text-center text-text-color py-4';
            noFoodItem.textContent = 'No food items logged for this day.';
            foodListEl.appendChild(noFoodItem);
        } else {
            dailyLog.forEach((item, index) => {
                const foodItem = document.createElement('li');
                foodItem.className = 'food-item flex justify-between items-center bg-gray-50 p-4 rounded-lg mb-2';
                foodItem.innerHTML = `
                    <span>${item.name} <span class="calories text-secondary-color">(${item.calories} kcal)</span></span>
                    <button class="delete-btn text-red-500 hover:text-red-700 transition-colors duration-300">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
                foodListEl.appendChild(foodItem);

                foodItem.querySelector('.delete-btn').addEventListener('click', function() {
                    deleteFoodItem(currentDayFormatted, index);
                });
                totalCalories += item.calories;
            });
        }
        totalCaloriesEl.textContent = totalCalories;
    }

    function addFoodItem() {
        const foodName = foodNameInput.value.trim();
        const foodCalories = parseInt(foodCaloriesInput.value.trim());

        if (foodName && !isNaN(foodCalories) && foodCalories > 0) {
            const currentDayFormatted = formatDate(selectedDate);
            if (!foodLogs[currentDayFormatted]) {
                foodLogs[currentDayFormatted] = [];
            }
            foodLogs[currentDayFormatted].push({ name: foodName, calories: foodCalories });
            localStorage.setItem('foodLogs', JSON.stringify(foodLogs));

            foodNameInput.value = '';
            foodCaloriesInput.value = '';
            renderFoodLog();
            renderCalendar(); // Re-render calendar to update 'has-food' mark
            showNotification('Food item added successfully!');
        } else {
            showNotification('Please enter a valid food item and calorie count.', 'error');
        }
    }

    function deleteFoodItem(date, index) {
        if (foodLogs[date]) {
            foodLogs[date].splice(index, 1);
            if (foodLogs[date].length === 0) {
                delete foodLogs[date]; // Remove array if empty
            }
            localStorage.setItem('foodLogs', JSON.stringify(foodLogs));
            renderFoodLog();
            renderCalendar(); // Re-render calendar to update 'has-food' mark
            showNotification('Food item removed!');
        }
    }

    function clearFoodLogForSelectedDay() {
        const currentDayFormatted = formatDate(selectedDate);
        if (foodLogs[currentDayFormatted]) {
            delete foodLogs[currentDayFormatted];
            localStorage.setItem('foodLogs', JSON.stringify(foodLogs));
            renderFoodLog();
            renderCalendar(); // Re-render calendar to update 'has-food' mark
            showNotification('Food log for this day cleared!');
        } else {
            showNotification('No food items to clear for this day.');
        }
    }


    prevMonthBtn.addEventListener('click', () => {
        currentMonth.setMonth(currentMonth.getMonth() - 1);
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth.setMonth(currentMonth.getMonth() + 1);
        renderCalendar();
    });

    addFoodBtn.addEventListener('click', addFoodItem);
    foodCaloriesInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addFoodItem();
        }
    });
    foodNameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            foodCaloriesInput.focus(); // Move focus to calories input
        }
    });

    clearLogBtn.addEventListener('click', clearFoodLogForSelectedDay);

    // Initial render
    displayDailyTip();
    renderCalendar();
    renderFoodLog(); // Render food log for the initial selected date (today)


    // --- Notification system ---
    const notification = document.getElementById('notification');
    const notificationMessage = document.getElementById('notification-message');

    function showNotification(message, type = 'success') {
        notificationMessage.textContent = message;
        notification.classList.remove('bg-primary-color', 'bg-red-500'); // Reset colors
        if (type === 'success') {
            notification.classList.add('bg-primary-color');
        } else if (type === 'error') {
            notification.classList.add('bg-red-500'); // Use a red background for errors
        }
        notification.classList.add('show');

        setTimeout(function() {
            notification.classList.remove('show');
        }, 3000);
    }

    // --- Smooth scrolling for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for fixed navbar height
                    behavior: 'smooth'
                });
            }
        });
    });
});