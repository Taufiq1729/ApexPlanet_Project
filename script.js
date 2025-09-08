// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const taskCount = document.getElementById('taskCount');
const imageUpload = document.getElementById('imageUpload');
const galleryGrid = document.getElementById('galleryGrid');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close');

// Notes Elements
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesList = document.getElementById('notesList');

// Product Listing Elements
const categoryFilter = document.getElementById('categoryFilter');
const priceRange = document.getElementById('priceRange');
const ratingFilter = document.getElementById('ratingFilter');
const clearFilters = document.getElementById('clearFilters');
const sortBy = document.getElementById('sortBy');
const gridView = document.getElementById('gridView');
const listView = document.getElementById('listView');
const searchInput = document.getElementById('searchInput');
const productsGrid = document.getElementById('productsGrid');
const productsCount = document.getElementById('productsCount');
const noProducts = document.getElementById('noProducts');

// Quiz Elements
const quizStart = document.getElementById('quizStart');
const quizContent = document.getElementById('quizContent');
const quizResults = document.getElementById('quizResults');
const startQuizBtn = document.getElementById('startQuizBtn');
const questionText = document.getElementById('questionText');
const questionOptions = document.getElementById('questionOptions');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const timerSpan = document.getElementById('timer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const finalScoreSpan = document.getElementById('finalScore');
const correctAnswersSpan = document.getElementById('correctAnswers');
const totalAnswersSpan = document.getElementById('totalAnswers');
const timeTakenSpan = document.getElementById('timeTaken');
const scoreMessageSpan = document.getElementById('scoreMessage');
const retakeQuizBtn = document.getElementById('retakeQuizBtn');

// Weather Elements
const cityInput = document.getElementById('cityInput');
const searchWeatherBtn = document.getElementById('searchWeatherBtn');
const weatherResult = document.getElementById('weatherResult');
const weatherError = document.getElementById('weatherError');
const weatherLoading = document.getElementById('weatherLoading');
const weatherCity = document.getElementById('weatherCity');
const weatherDate = document.getElementById('weatherDate');
const weatherIcon = document.getElementById('weatherIcon');
const weatherTemperature = document.getElementById('weatherTemperature');
const weatherDescription = document.getElementById('weatherDescription');
const weatherFeelsLike = document.getElementById('weatherFeelsLike');
const weatherHumidity = document.getElementById('weatherHumidity');
const weatherWind = document.getElementById('weatherWind');
const weatherVisibility = document.getElementById('weatherVisibility');
const errorMessage = document.getElementById('errorMessage');

// Carousel Elements
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselIndicators = document.getElementById('carouselIndicators');
const autoPlayBtn = document.getElementById('autoPlayBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');

// Global Variables
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let notes = JSON.parse(localStorage.getItem('notes')) || [];
let currentFilter = 'all';

// Product Listing Variables
let allProducts = [];
let filteredProducts = [];
let currentView = 'grid';

// Quiz Variables
let currentQuestionIndex = 0;
let userAnswers = [];
let quizTimer;
let startTime;
let isQuizActive = false;

// Carousel Variables
let currentSlide = 0;
let autoPlayInterval;
let isAutoPlaying = false;

// Quiz Questions
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlink and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: [
            "text-color",
            "color",
            "font-color",
            "text-style"
        ],
        correct: 1
    },
    {
        question: "How do you declare a JavaScript variable?",
        options: [
            "v carName;",
            "variable carName;",
            "var carName;",
            "varname carName;"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<script>",
            "<style>",
            "<css>",
            "<link>"
        ],
        correct: 1
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: [
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = 'red', 'green', 'blue'",
            "var colors = ['red', 'green', 'blue']",
            "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
        ],
        correct: 2
    },
    {
        question: "Which property is used to change the background color?",
        options: [
            "background-color",
            "bgcolor",
            "color",
            "background"
        ],
        correct: 0
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function myFunction()",
            "function:myFunction()",
            "function = myFunction()",
            "function myFunction"
        ],
        correct: 0
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "style",
            "font",
            "styles"
        ],
        correct: 1
    },
    {
        question: "How do you add a comment in JavaScript?",
        options: [
            "<!--This is a comment-->",
            "//This is a comment",
            "/*This is a comment*/",
            "Both B and C"
        ],
        correct: 3
    },
    {
        question: "Which method is used to remove the last element from an array?",
        options: [
            "pop()",
            "push()",
            "shift()",
            "unshift()"
        ],
        correct: 0
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupNavigation();
    setupThemeToggle();
    setupFormValidation();
    setupTodoList();
    setupNotes();
    setupProductListing();
    setupImageGallery();
    setupSmoothScrolling();
    setupQuiz();
    setupWeather();
    setupCarousel();
    loadTodos();
    loadNotes();
    updateTaskCount();
}

// Navigation Setup
function setupNavigation() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Theme Toggle
function setupThemeToggle() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        
        if (isDark) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Quiz Setup
function setupQuiz() {
    startQuizBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    retakeQuizBtn.addEventListener('click', resetQuiz);
    
    totalQuestionsSpan.textContent = quizQuestions.length;
}

function startQuiz() {
    isQuizActive = true;
    currentQuestionIndex = 0;
    userAnswers = new Array(quizQuestions.length).fill(null);
    startTime = Date.now();
    
    quizStart.style.display = 'none';
    quizContent.style.display = 'block';
    quizResults.style.display = 'none';
    
    displayQuestion();
    startTimer();
}

function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    questionOptions.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'quiz-option';
        optionElement.textContent = option;
        
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        optionElement.addEventListener('click', () => selectOption(index));
        questionOptions.appendChild(optionElement);
    });
    
    updateNavigationButtons();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Remove previous selection
    questionOptions.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    questionOptions.children[optionIndex].classList.add('selected');
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

function nextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        finishQuiz();
    }
}

function updateNavigationButtons() {
    prevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizQuestions.length - 1) {
        nextBtn.innerHTML = 'Finish <i class="fas fa-check"></i>';
    } else {
        nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
    }
}

function startTimer() {
    let timeLeft = 60;
    timerSpan.textContent = timeLeft;
    
    quizTimer = setInterval(() => {
        timeLeft--;
        timerSpan.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(quizTimer);
            finishQuiz();
        }
    }, 1000);
}

function finishQuiz() {
    clearInterval(quizTimer);
    isQuizActive = false;
    
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    const correctAnswers = userAnswers.filter((answer, index) => 
        answer === quizQuestions[index].correct
    ).length;
    
    const score = Math.round((correctAnswers / quizQuestions.length) * 100);
    
    // Update results
    finalScoreSpan.textContent = score;
    correctAnswersSpan.textContent = correctAnswers;
    totalAnswersSpan.textContent = quizQuestions.length;
    timeTakenSpan.textContent = timeTaken;
    
    // Set score message
    if (score >= 90) {
        scoreMessageSpan.textContent = "Excellent! You're a web development expert!";
    } else if (score >= 70) {
        scoreMessageSpan.textContent = "Great job! You have solid web development knowledge!";
    } else if (score >= 50) {
        scoreMessageSpan.textContent = "Good effort! Keep learning and practicing!";
    } else {
        scoreMessageSpan.textContent = "Keep studying! Practice makes perfect!";
    }
    
    quizContent.style.display = 'none';
    quizResults.style.display = 'block';
}

function resetQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    isQuizActive = false;
    
    quizResults.style.display = 'none';
    quizStart.style.display = 'block';
    
    timerSpan.textContent = '60';
}

// Weather Setup
function setupWeather() {
    searchWeatherBtn.addEventListener('click', getWeather);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            getWeather();
        }
    });
}

async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        showWeatherError('Please enter a city name');
        return;
    }
    
    showWeatherLoading();
    
    try {
        // Using OpenWeatherMap API (free tier)
        const apiKey = 'demo'; // In production, we'd use a real API key
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (error) {
        console.error('Weather API Error:', error);
        // For demo purposes, show mock data
        showMockWeather(city);
    }
}

function showMockWeather(city) {
    const mockData = {
        name: city,
        main: {
            temp: Math.floor(Math.random() * 30) + 5,
            feels_like: Math.floor(Math.random() * 30) + 5,
            humidity: Math.floor(Math.random() * 40) + 30
        },
        weather: [{
            description: ['clear sky', 'scattered clouds', 'light rain', 'sunny'][Math.floor(Math.random() * 4)]
        }],
        wind: {
            speed: Math.floor(Math.random() * 20) + 5
        },
        visibility: Math.floor(Math.random() * 5000) + 5000
    };
    
    displayWeather(mockData);
}

function displayWeather(data) {
    hideWeatherLoading();
    hideWeatherError();
    
    weatherCity.textContent = data.name;
    weatherDate.textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    weatherTemperature.textContent = Math.round(data.main.temp);
    weatherFeelsLike.textContent = Math.round(data.main.feels_like);
    weatherHumidity.textContent = data.main.humidity;
    weatherWind.textContent = Math.round(data.wind.speed * 3.6); // Convert m/s to km/h
    weatherVisibility.textContent = Math.round(data.visibility / 1000);
    weatherDescription.textContent = data.weather[0].description;
    
    // Set weather icon based on description
    const description = data.weather[0].description.toLowerCase();
    if (description.includes('rain')) {
        weatherIcon.className = 'fas fa-cloud-rain';
    } else if (description.includes('cloud')) {
        weatherIcon.className = 'fas fa-cloud';
    } else if (description.includes('snow')) {
        weatherIcon.className = 'fas fa-snowflake';
    } else {
        weatherIcon.className = 'fas fa-sun';
    }
    
    weatherResult.style.display = 'block';
}

function showWeatherLoading() {
    weatherLoading.style.display = 'block';
    weatherResult.style.display = 'none';
    weatherError.style.display = 'none';
}

function hideWeatherLoading() {
    weatherLoading.style.display = 'none';
}

function showWeatherError(message) {
    errorMessage.textContent = message;
    weatherError.style.display = 'block';
    weatherResult.style.display = 'none';
    weatherLoading.style.display = 'none';
}

function hideWeatherError() {
    weatherError.style.display = 'none';
}

// Carousel Setup
function setupCarousel() {
    const slides = carouselTrack.children;
    const totalSlides = slides.length;
    
    // Create indicators
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'carousel-indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(i));
        carouselIndicators.appendChild(indicator);
    }
    
    // Event listeners
    carouselPrev.addEventListener('click', previousSlide);
    carouselNext.addEventListener('click', nextSlide);
    autoPlayBtn.addEventListener('click', toggleAutoPlay);
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            previousSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    carouselTrack.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    });
    
    carouselTrack.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                previousSlide();
            }
        }
    }
    
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function previousSlide() {
    const slides = carouselTrack.children;
    currentSlide = currentSlide > 0 ? currentSlide - 1 : slides.length - 1;
    updateCarousel();
}

function nextSlide() {
    const slides = carouselTrack.children;
    currentSlide = currentSlide < slides.length - 1 ? currentSlide + 1 : 0;
    updateCarousel();
}

function updateCarousel() {
    const slides = carouselTrack.children;
    const totalSlides = slides.length;
    
    // Update track position
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update indicators
    const indicators = carouselIndicators.children;
    for (let i = 0; i < indicators.length; i++) {
        indicators[i].classList.toggle('active', i === currentSlide);
    }
    
    // Update navigation buttons
    carouselPrev.disabled = currentSlide === 0;
    carouselNext.disabled = currentSlide === totalSlides - 1;
}

function toggleAutoPlay() {
    if (isAutoPlaying) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

function startAutoPlay() {
    isAutoPlaying = true;
    autoPlayBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
    autoPlayBtn.classList.add('active');
    
    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 3000);
}

function stopAutoPlay() {
    isAutoPlaying = false;
    autoPlayBtn.innerHTML = '<i class="fas fa-play"></i> Auto Play';
    autoPlayBtn.classList.remove('active');
    
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

function toggleFullscreen() {
    const carouselContainer = document.querySelector('.carousel-container');
    
    if (!document.fullscreenElement) {
        carouselContainer.requestFullscreen().catch(err => {
            console.log('Fullscreen request failed:', err);
        });
        fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i> Exit Fullscreen';
    } else {
        document.exitFullscreen();
        fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i> Fullscreen';
    }
}

// Form Validation
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');

    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });

    form.addEventListener('submit', handleFormSubmit);
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(field.id + 'Error');
    
    // Clear previous error
    clearFieldError(field);

    // Validation rules
    switch(field.id) {
        case 'name':
            if (value.length < 2) {
                showFieldError(field, 'Name must be at least 2 characters long');
            } else if (!/^[a-zA-Z\s]+$/.test(value)) {
                showFieldError(field, 'Name can only contain letters and spaces');
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(field, 'Please enter a valid email address');
            }
            break;
            
        case 'phone':
            if (value && !/^[\+]?[1-9][\d]{0,15}$/.test(value.replace(/[\s\-\(\)]/g, ''))) {
                showFieldError(field, 'Please enter a valid phone number');
            }
            break;
            
        case 'subject':
            if (!value) {
                showFieldError(field, 'Please select a subject');
            }
            break;
            
        case 'message':
            if (value.length < 10) {
                showFieldError(field, 'Message must be at least 10 characters long');
            }
            break;
    }
}

function showFieldError(field, message) {
    const errorElement = document.getElementById(field.id + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        field.style.borderColor = '#e74c3c';
    }
}

function clearFieldError(field) {
    const errorElement = document.getElementById(field.id + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
        field.style.borderColor = '';
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;

    // Validate all fields
    inputs.forEach(input => {
        if (input.hasAttribute('required') || input.value.trim()) {
            validateField(input);
            if (document.getElementById(input.id + 'Error').textContent) {
                isValid = false;
            }
        }
    });

    if (isValid) {
        showSuccessMessage();
        form.reset();
        // Here you would typically send the form data to a server
        console.log('Form submitted successfully:', getFormData(form));
    }
}

function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    return data;
}

function showSuccessMessage() {
    const successMessage = document.getElementById('formSuccess');
    successMessage.style.display = 'block';
    successMessage.classList.add('fade-in');
    
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// To-Do List Setup
function setupTodoList() {
    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text) {
        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        todos.push(todo);
        saveTodos();
        renderTodos();
        updateTaskCount();
        todoInput.value = '';
        
        // Add animation
        const newTodoElement = document.querySelector(`[data-id="${todo.id}"]`);
        if (newTodoElement) {
            newTodoElement.classList.add('slide-in');
        }
    }
}

function toggleTodo(id) {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos();
    renderTodos();
    updateTaskCount();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
    updateTaskCount();
}

function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
    updateTaskCount();
}

function renderTodos() {
    const filteredTodos = todos.filter(todo => {
        switch(currentFilter) {
            case 'active': return !todo.completed;
            case 'completed': return todo.completed;
            default: return true;
        }
    });

    todoList.innerHTML = filteredTodos.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodo(${todo.id})">
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="todo-delete" onclick="deleteTodo(${todo.id})">
                <i class="fas fa-trash"></i>
            </button>
        </li>
    `).join('');
}

function updateTaskCount() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    taskCount.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
    renderTodos();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Image Gallery Setup
function setupImageGallery() {
    imageUpload.addEventListener('change', handleImageUpload);
    
    // Modal functionality
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });
}

function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                addImageToGallery(e.target.result, file.name);
            };
            reader.readAsDataURL(file);
        }
    });
}

function addImageToGallery(src, alt) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item fade-in';
    galleryItem.innerHTML = `
        <img src="${src}" alt="${alt}" onclick="openModal('${src}')">
        <div class="gallery-overlay">
            <i class="fas fa-expand"></i>
        </div>
        <button class="gallery-delete" onclick="removeImage(this)" aria-label="Delete image">
            <i class="fas fa-trash"></i>
        </button>
    `;
    galleryGrid.appendChild(galleryItem);
}

function removeImage(buttonEl) {
    const item = buttonEl.closest('.gallery-item');
    if (!item) return;
    const img = item.querySelector('img');
    const src = img ? img.src : '';

    // If the modal is open showing this image, close it first
    if (modal.style.display === 'block' && modalImage && modalImage.src === src) {
        modal.style.display = 'none';
        modalImage.src = '';
    }

    item.remove();
    showNotification('Image removed', 'success');
}

function openModal(src) {
    modalImage.src = src;
    modal.style.display = 'block';
}

// Smooth Scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type} fade-in`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 3000;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Performance optimization: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Notes Setup
function setupNotes() {
    addNoteBtn.addEventListener('click', addNote);
    
    // Add note on Enter key in title field
    noteTitle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            noteContent.focus();
        }
    });
    
    // Add note on Ctrl+Enter in content field
    noteContent.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            addNote();
        }
    });
}

function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();
    
    if (title && content) {
        const note = {
            id: Date.now(),
            title: title,
            content: content,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        notes.unshift(note); // Add to beginning of array
        saveNotes();
        renderNotes();
        
        // Clear form
        noteTitle.value = '';
        noteContent.value = '';
        noteTitle.focus();
        
        showNotification('Note added successfully!', 'success');
    } else {
        showNotification('Please fill in both title and content', 'error');
    }
}

function editNote(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    
    const noteElement = document.querySelector(`[data-note-id="${id}"]`);
    const editForm = noteElement.querySelector('.note-edit-form');
    const displayContent = noteElement.querySelector('.note-display');
    
    // Populate edit form
    const titleInput = editForm.querySelector('input');
    const contentInput = editForm.querySelector('textarea');
    titleInput.value = note.title;
    contentInput.value = note.content;
    
    // Show edit form, hide display
    editForm.classList.add('active');
    displayContent.style.display = 'none';
    
    // Focus on title input
    titleInput.focus();
}

function saveNoteEdit(id) {
    const note = notes.find(n => n.id === id);
    if (!note) return;
    
    const noteElement = document.querySelector(`[data-note-id="${id}"]`);
    const editForm = noteElement.querySelector('.note-edit-form');
    const displayContent = noteElement.querySelector('.note-display');
    
    const titleInput = editForm.querySelector('input');
    const contentInput = editForm.querySelector('textarea');
    
    const newTitle = titleInput.value.trim();
    const newContent = contentInput.value.trim();
    
    if (newTitle && newContent) {
        note.title = newTitle;
        note.content = newContent;
        note.updatedAt = new Date().toISOString();
        
        saveNotes();
        renderNotes();
        showNotification('Note updated successfully!', 'success');
    } else {
        showNotification('Please fill in both title and content', 'error');
    }
}

function cancelNoteEdit(id) {
    const noteElement = document.querySelector(`[data-note-id="${id}"]`);
    const editForm = noteElement.querySelector('.note-edit-form');
    const displayContent = noteElement.querySelector('.note-display');
    
    editForm.classList.remove('active');
    displayContent.style.display = 'block';
}

function deleteNote(id) {
    if (confirm('Are you sure you want to delete this note?')) {
        notes = notes.filter(note => note.id !== id);
        saveNotes();
        renderNotes();
        showNotification('Note deleted successfully!', 'success');
    }
}

function renderNotes() {
    if (notes.length === 0) {
        notesList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 20px;">No notes yet. Create your first note above!</p>';
        return;
    }
    
    notesList.innerHTML = notes.map(note => `
        <div class="note-item" data-note-id="${note.id}">
            <div class="note-display">
                <div class="note-header">
                    <h4 class="note-title">${escapeHtml(note.title)}</h4>
                    <span class="note-date">${formatDate(note.updatedAt)}</span>
                </div>
                <div class="note-content">${escapeHtml(note.content)}</div>
                <div class="note-actions">
                    <button class="note-edit-btn" onclick="editNote(${note.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="note-delete-btn" onclick="deleteNote(${note.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
            <div class="note-edit-form">
                <input type="text" placeholder="Note title..." value="${escapeHtml(note.title)}">
                <textarea placeholder="Write your note here...">${escapeHtml(note.content)}</textarea>
                <div>
                    <button class="note-save-btn" onclick="saveNoteEdit(${note.id})">
                        <i class="fas fa-save"></i> Save
                    </button>
                    <button class="note-cancel-btn" onclick="cancelNoteEdit(${note.id})">
                        <i class="fas fa-times"></i> Cancel
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function loadNotes() {
    renderNotes();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
        return 'Today';
    } else if (diffDays === 2) {
        return 'Yesterday';
    } else if (diffDays <= 7) {
        return `${diffDays - 1} days ago`;
    } else {
        return date.toLocaleDateString();
    }
}

// Add some sample todos on first visit
if (todos.length === 0) {
    const sampleTodos = [
        { id: 1, text: 'Learn HTML, CSS, and JavaScript', completed: false, createdAt: new Date().toISOString() },
        { id: 2, text: 'Build responsive layouts', completed: false, createdAt: new Date().toISOString() },
        { id: 3, text: 'Practice form validation', completed: true, createdAt: new Date().toISOString() }
    ];
    todos = sampleTodos;
    saveTodos();
}

// Add some sample notes on first visit
if (notes.length === 0) {
    const sampleNotes = [
        {
            id: 1,
            title: 'Welcome to Notes!',
            content: 'This is your first note. You can edit or delete it anytime.\n\nTry creating a new note using the form above!',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        },
        {
            id: 2,
            title: 'Keyboard Shortcuts',
            content: '• Press Enter in title field to focus content\n• Press Ctrl+Enter in content to save\n• All notes are automatically saved to local storage',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }
    ];
    notes = sampleNotes;
    saveNotes();
}

// Product Listing Setup
function setupProductListing() {
    // Initialize products data
    initializeProducts();
    
    // Event listeners
    categoryFilter.addEventListener('change', filterProducts);
    priceRange.addEventListener('change', filterProducts);
    ratingFilter.addEventListener('change', filterProducts);
    sortBy.addEventListener('change', sortProducts);
    searchInput.addEventListener('input', debounce(filterProducts, 300));
    clearFilters.addEventListener('click', clearAllFilters);
    
    gridView.addEventListener('click', () => switchView('grid'));
    listView.addEventListener('click', () => switchView('list'));
    
    // Initial render
    renderProducts();
}

function initializeProducts() {
    allProducts = [
        {
            id: 1,
            name: "Wireless Bluetooth Headphones",
            category: "electronics",
            price: 79.99,
            originalPrice: 99.99,
            rating: 4.5,
            reviewCount: 128,
            description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
            image: "https://picsum.photos/300/200?random=20",
            badge: "sale",
            dateAdded: "2024-01-15"
        },
        {
            id: 2,
            name: "Cotton T-Shirt",
            category: "clothing",
            price: 24.99,
            originalPrice: null,
            rating: 4.2,
            reviewCount: 89,
            description: "Comfortable 100% cotton t-shirt available in multiple colors and sizes.",
            image: "https://picsum.photos/300/200?random=21",
            badge: null,
            dateAdded: "2024-01-10"
        },
        {
            id: 3,
            name: "JavaScript Programming Book",
            category: "books",
            price: 45.99,
            originalPrice: null,
            rating: 4.8,
            reviewCount: 156,
            description: "Comprehensive guide to modern JavaScript development with practical examples.",
            image: "https://picsum.photos/300/200?random=22",
            badge: "new",
            dateAdded: "2024-01-20"
        },
        {
            id: 4,
            name: "Smart Home Security Camera",
            category: "electronics",
            price: 129.99,
            originalPrice: 149.99,
            rating: 4.3,
            reviewCount: 67,
            description: "1080p HD security camera with night vision and mobile app control.",
            image: "https://picsum.photos/300/200?random=23",
            badge: "sale",
            dateAdded: "2024-01-12"
        },
        {
            id: 5,
            name: "Running Shoes",
            category: "sports",
            price: 89.99,
            originalPrice: null,
            rating: 4.6,
            reviewCount: 203,
            description: "Lightweight running shoes with excellent cushioning and breathable material.",
            image: "https://picsum.photos/300/200?random=24",
            badge: null,
            dateAdded: "2024-01-08"
        },
        {
            id: 6,
            name: "Garden Tool Set",
            category: "home",
            price: 34.99,
            originalPrice: null,
            rating: 4.1,
            reviewCount: 45,
            description: "Complete set of essential gardening tools for home garden maintenance.",
            image: "https://picsum.photos/300/200?random=25",
            badge: null,
            dateAdded: "2024-01-05"
        },
        {
            id: 7,
            name: "Designer Jeans",
            category: "clothing",
            price: 69.99,
            originalPrice: 89.99,
            rating: 4.4,
            reviewCount: 92,
            description: "Premium denim jeans with modern fit and sustainable materials.",
            image: "https://picsum.photos/300/200?random=26",
            badge: "sale",
            dateAdded: "2024-01-18"
        },
        {
            id: 8,
            name: "Coffee Maker",
            category: "home",
            price: 159.99,
            originalPrice: null,
            rating: 4.7,
            reviewCount: 134,
            description: "Programmable coffee maker with built-in grinder and thermal carafe.",
            image: "https://picsum.photos/300/200?random=27",
            badge: "new",
            dateAdded: "2024-01-22"
        },
        {
            id: 9,
            name: "Yoga Mat",
            category: "sports",
            price: 29.99,
            originalPrice: null,
            rating: 4.0,
            reviewCount: 78,
            description: "Non-slip yoga mat with carrying strap, perfect for home workouts.",
            image: "https://picsum.photos/300/200?random=28",
            badge: null,
            dateAdded: "2024-01-14"
        },
        {
            id: 10,
            name: "Web Development Guide",
            category: "books",
            price: 39.99,
            originalPrice: null,
            rating: 4.9,
            reviewCount: 187,
            description: "Complete guide to modern web development including HTML, CSS, and JavaScript.",
            image: "https://picsum.photos/300/200?random=29",
            badge: null,
            dateAdded: "2024-01-16"
        },
        {
            id: 11,
            name: "Smartphone Case",
            category: "electronics",
            price: 19.99,
            originalPrice: null,
            rating: 4.2,
            reviewCount: 56,
            description: "Protective smartphone case with wireless charging compatibility.",
            image: "https://picsum.photos/300/200?random=30",
            badge: null,
            dateAdded: "2024-01-11"
        },
        {
            id: 12,
            name: "Winter Jacket",
            category: "clothing",
            price: 149.99,
            originalPrice: 199.99,
            rating: 4.5,
            reviewCount: 73,
            description: "Warm winter jacket with water-resistant coating and insulated lining.",
            image: "https://picsum.photos/300/200?random=31",
            badge: "sale",
            dateAdded: "2024-01-09"
        },
        {
            id: 13,
            name: "4K Ultra HD TV",
            category: "electronics",
            price: 499.99,
            originalPrice: 599.99,
            rating: 4.7,
            reviewCount: 264,
            description: "55-inch 4K UHD Smart TV with HDR support and streaming apps.",
            image: "https://picsum.photos/300/200?random=32",
            badge: "sale",
            dateAdded: "2024-02-01"
        },
        {
            id: 14,
            name: "Stainless Steel Cookware Set",
            category: "home",
            price: 119.99,
            originalPrice: 149.99,
            rating: 4.3,
            reviewCount: 98,
            description: "10-piece durable stainless steel cookware set for everyday cooking.",
            image: "https://picsum.photos/300/200?random=33",
            badge: null,
            dateAdded: "2024-02-05"
        },
        {
            id: 15,
            name: "Trail Running Backpack",
            category: "sports",
            price: 59.99,
            originalPrice: null,
            rating: 4.1,
            reviewCount: 47,
            description: "Lightweight hydration-compatible backpack for trail runs and hikes.",
            image: "https://picsum.photos/300/200?random=34",
            badge: "new",
            dateAdded: "2024-02-10"
        },
        {
            id: 16,
            name: "Noise-Isolating Earbuds",
            category: "electronics",
            price: 29.99,
            originalPrice: 39.99,
            rating: 3.8,
            reviewCount: 321,
            description: "Compact wired earbuds with in-line mic and deep bass.",
            image: "https://picsum.photos/300/200?random=35",
            badge: "sale",
            dateAdded: "2024-02-08"
        },
        {
            id: 17,
            name: "Cotton Hoodie",
            category: "clothing",
            price: 34.50,
            originalPrice: null,
            rating: 4.0,
            reviewCount: 65,
            description: "Soft mid-weight hoodie with kangaroo pocket and adjustable drawstring.",
            image: "https://picsum.photos/300/200?random=36",
            badge: null,
            dateAdded: "2024-02-03"
        },
        {
            id: 18,
            name: "Beginner Yoga Guide",
            category: "books",
            price: 18.99,
            originalPrice: null,
            rating: 4.4,
            reviewCount: 142,
            description: "Illustrated introduction to yoga poses, breathing, and routines.",
            image: "https://picsum.photos/300/200?random=37",
            badge: null,
            dateAdded: "2024-02-12"
        },
        {
            id: 19,
            name: "Air Fryer XL",
            category: "home",
            price: 159.00,
            originalPrice: 199.00,
            rating: 4.6,
            reviewCount: 221,
            description: "Large-capacity air fryer with digital controls and 8 presets.",
            image: "https://picsum.photos/300/200?random=38",
            badge: "sale",
            dateAdded: "2024-02-14"
        },
        {
            id: 20,
            name: "Hiking Poles (Pair)",
            category: "sports",
            price: 42.99,
            originalPrice: null,
            rating: 3.9,
            reviewCount: 58,
            description: "Adjustable aluminum trekking poles with shock absorption.",
            image: "https://picsum.photos/300/200?random=39",
            badge: null,
            dateAdded: "2024-02-06"
        },
        {
            id: 21,
            name: "Mechanical Keyboard",
            category: "electronics",
            price: 119.00,
            originalPrice: 139.00,
            rating: 4.8,
            reviewCount: 412,
            description: "Hot-swappable mechanical keyboard with RGB and PBT keycaps.",
            image: "https://picsum.photos/300/200?random=40",
            badge: "new",
            dateAdded: "2024-02-18"
        },
        {
            id: 22,
            name: "Classic Literature Collection",
            category: "books",
            price: 24.99,
            originalPrice: 34.99,
            rating: 4.2,
            reviewCount: 76,
            description: "Box set of timeless classics in compact paperback editions.",
            image: "https://picsum.photos/300/200?random=41",
            badge: null,
            dateAdded: "2024-02-16"
        }
    ];
    
    filteredProducts = [...allProducts];
}

function filterProducts() {
    const category = categoryFilter.value;
    const price = priceRange.value;
    const rating = parseFloat(ratingFilter.value);
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredProducts = allProducts.filter(product => {
        // Category filter
        if (category !== 'all' && product.category !== category) {
            return false;
        }
        
        // Price filter
        if (price !== 'all') {
            const [min, max] = price.split('-').map(p => p === '+' ? Infinity : parseFloat(p));
            if (product.price < min || (max !== Infinity && product.price > max)) {
                return false;
            }
        }
        
        // Rating filter
        if (rating > 0 && product.rating < rating) {
            return false;
        }
        
        // Search filter
        if (searchTerm && !product.name.toLowerCase().includes(searchTerm) && 
            !product.description.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        return true;
    });
    
    sortProducts();
    renderProducts();
}

function sortProducts() {
    const sortValue = sortBy.value;
    
    filteredProducts.sort((a, b) => {
        switch (sortValue) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            case 'newest':
                return new Date(b.dateAdded) - new Date(a.dateAdded);
            default:
                return 0;
        }
    });
    
    renderProducts();
}

function renderProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        noProducts.style.display = 'block';
        productsCount.textContent = 'No products found';
        return;
    }
    
    productsGrid.style.display = 'grid';
    noProducts.style.display = 'none';
    productsCount.textContent = `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} found`;
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card ${currentView === 'list' ? 'list-view' : ''}" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<div class="product-badge ${product.badge}">${product.badge.toUpperCase()}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviewCount})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="view-details-btn" onclick="viewProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

function switchView(view) {
    currentView = view;
    
    // Update button states
    gridView.classList.toggle('active', view === 'grid');
    listView.classList.toggle('active', view === 'list');
    
    // Update grid class
    productsGrid.classList.toggle('list-view', view === 'list');
    
    // Re-render products
    renderProducts();
}

function clearAllFilters() {
    categoryFilter.value = 'all';
    priceRange.value = 'all';
    ratingFilter.value = '0';
    searchInput.value = '';
    
    filteredProducts = [...allProducts];
    sortProducts();
    renderProducts();
    
    showNotification('All filters cleared', 'success');
}

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.name} added to cart!`, 'success');
        // Here you would typically add to a cart array or send to a server
    }
}

function viewProductDetails(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        // Here you would typically open a modal or navigate to a product detail page
        showNotification(`Viewing details for ${product.name}`, 'info');
    }
}