// ==================== MOCK DATA ====================
const coursesData = [
    {
        id: 1,
        title: 'Complete Web Development Bootcamp',
        instructor: 'John Doe',
        price: 89.99,
        rating: 4.8,
        students: 12453,
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
        category: 'Development',
        lessons: 45,
        duration: '40 hours',
        description: 'Master web development from scratch with HTML, CSS, JavaScript, React, Node.js and more.'
    },
    {
        id: 2,
        title: 'Advanced JavaScript Mastery',
        instructor: 'Sarah Smith',
        price: 79.99,
        rating: 4.9,
        students: 8932,
        image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=300&fit=crop',
        category: 'Development',
        lessons: 38,
        duration: '30 hours',
        description: 'Deep dive into advanced JavaScript concepts, ES6+, async programming, and modern frameworks.'
    },
    {
        id: 3,
        title: 'UI/UX Design Principles',
        instructor: 'Mike Johnson',
        price: 69.99,
        rating: 4.7,
        students: 6521,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
        category: 'Design',
        lessons: 32,
        duration: '25 hours',
        description: 'Learn the fundamentals of user interface and user experience design.'
    },
    {
        id: 4,
        title: 'Digital Marketing Masterclass',
        instructor: 'David Brown',
        price: 59.99,
        rating: 4.6,
        students: 4532,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
        category: 'Marketing',
        lessons: 28,
        duration: '20 hours',
        description: 'Master digital marketing strategies including SEO, social media, email marketing and analytics.'
    },
    {
        id: 5,
        title: 'Mobile App Development',
        instructor: 'Lisa Wang',
        price: 89.99,
        rating: 4.8,
        students: 9876,
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
        category: 'Development',
        lessons: 42,
        duration: '35 hours',
        description: 'Build native mobile apps for iOS and Android using React Native and Flutter.'
    },
    {
        id: 6,
        title: 'Business Strategy & Planning',
        instructor: 'Robert Chen',
        price: 74.99,
        rating: 4.7,
        students: 5643,
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
        category: 'Business',
        lessons: 35,
        duration: '28 hours',
        description: 'Learn strategic planning, business development, and management principles.'
    }
];

const lessonsData = [
    { id: 1, title: 'Introduction to the Course', duration: '15:30', completed: false },
    { id: 2, title: 'Setting Up Your Environment', duration: '12:45', completed: false },
    { id: 3, title: 'HTML Fundamentals', duration: '25:20', completed: false },
    { id: 4, title: 'CSS Basics and Styling', duration: '30:15', completed: false },
    { id: 5, title: 'JavaScript Introduction', duration: '28:40', completed: false },
    { id: 6, title: 'DOM Manipulation', duration: '22:30', completed: false },
    { id: 7, title: 'Building Your First Project', duration: '45:20', completed: false },
    { id: 8, title: 'Advanced CSS Techniques', duration: '35:10', completed: false }
];

// ==================== STATE MANAGEMENT ====================
let currentUser = null;
let currentLesson = 0;
let sidebarOpen = false;
let enrolledCoursesData = [];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadUserFromStorage();
});

function initializeApp() {
    renderFeaturedCourses();
    renderAllCourses();
    renderEnrolledCourses();
    renderLessons();
    showPage('home');
}

function setupEventListeners() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup Form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Course Upload Form
    const courseUploadForm = document.getElementById('courseUploadForm');
    if (courseUploadForm) {
        courseUploadForm.addEventListener('submit', handleCourseUpload);
    }

    // Search Input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
}

// ==================== LOCAL STORAGE ====================
function saveUserToStorage(user) {
    localStorage.setItem('eliteLmsUser', JSON.stringify(user));
    localStorage.setItem('eliteLmsEnrolled', JSON.stringify(enrolledCoursesData));
}

function loadUserFromStorage() {
    const savedUser = localStorage.getItem('eliteLmsUser');
    const savedEnrolled = localStorage.getItem('eliteLmsEnrolled');
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    if (savedEnrolled) {
        enrolledCoursesData = JSON.parse(savedEnrolled);
        renderEnrolledCourses();
        updateDashboardStats();
    }
}

function clearUserStorage() {
    localStorage.removeItem('eliteLmsUser');
    localStorage.removeItem('eliteLmsEnrolled');
}

// ==================== PAGE NAVIGATION ====================
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(pageName + 'Page');
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// ==================== RENDER FUNCTIONS ====================
function renderFeaturedCourses() {
    const container = document.getElementById('featuredCourses');
    if (!container) return;

    const featured = coursesData.slice(0, 3);
    container.innerHTML = featured.map(course => createCourseCard(course)).join('');
}

function renderAllCourses() {
    const container = document.getElementById('allCourses');
    if (!container) return;

    container.innerHTML = coursesData.map(course => createCourseCard(course)).join('');
}

function renderEnrolledCourses() {
    const container = document.getElementById('enrolledCourses');
    if (!container) return;

    if (enrolledCoursesData.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-book" style="font-size: 3rem; color: var(--text-gray); margin-bottom: 1rem;"></i>
                <h3>No Enrolled Courses</h3>
                <p style="color: var(--text-gray); margin-bottom: 1rem;">Start learning by enrolling in a course!</p>
                <button class="btn-primary" onclick="showPage('courses')">Browse Courses</button>
            </div>
        `;
        return;
    }

    container.innerHTML = enrolledCoursesData.map(course => createEnrolledCard(course)).join('');
}

function renderLessons() {
    const container = document.getElementById('lessonsList');
    if (!container) return;

    container.innerHTML = lessonsData.map((lesson, index) => `
        <div class="lesson-item ${index === currentLesson ? 'active' : ''} ${lesson.completed ? 'completed' : ''}" 
             onclick="selectLesson(${index})">
            <div class="lesson-info">
                <h4>${lesson.title}</h4>
                <span class="lesson-duration"><i class="fas fa-clock"></i> ${lesson.duration}</span>
            </div>
            <div class="lesson-status">
                ${lesson.completed ? '<i class="fas fa-check-circle"></i>' : ''}
            </div>
        </div>
    `).join('');

    updateProgress();
}

function createCourseCard(course) {
    const isEnrolled = enrolledCoursesData.some(c => c.id === course.id);
    const btnText = isEnrolled ? 'Go to Course' : 'Enroll Now';
    const btnAction = isEnrolled ? `startLearning(${course.id})` : `enrollCourse(${course.id})`;
    
    return `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor"><i class="fas fa-user"></i> ${course.instructor}</p>
                <div class="course-meta">
                    <div class="course-rating">
                        <i class="fas fa-star"></i>
                        <span>${course.rating} (${course.students.toLocaleString()})</span>
                    </div>
                    <span><i class="fas fa-book"></i> ${course.lessons} lessons</span>
                </div>
                <div class="course-footer">
                    <span class="course-price">$${course.price}</span>
                    <button class="btn-enroll" onclick="event.stopPropagation(); ${btnAction}">
                        ${btnText}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function createEnrolledCard(course) {
    return `
        <div class="enrolled-card" onclick="startLearning(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor"><i class="fas fa-user"></i> ${course.instructor}</p>
                <div class="progress-section">
                    <p>${course.progress}% Complete</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                    <button class="btn-continue" onclick="event.stopPropagation(); startLearning(${course.id})">
                        Continue Learning
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ==================== COURSE FUNCTIONS ====================
function viewCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (course) {
        alert(`Course: ${course.title}\n\n${course.description}\n\nClick "Enroll Now" to start learning!`);
    }
}

function enrollCourse(courseId) {
    if (!currentUser) {
        alert('Please login to enroll in courses');
        showPage('login');
        return;
    }

    const course = coursesData.find(c => c.id === courseId);
    const alreadyEnrolled = enrolledCoursesData.some(c => c.id === courseId);
    
    if (alreadyEnrolled) {
        alert('You are already enrolled in this course!');
        return;
    }
    
    if (course) {
        enrolledCoursesData.push({
            ...course,
            progress: 0,
            enrolledDate: new Date().toISOString()
        });
        
        saveUserToStorage(currentUser);
        renderEnrolledCourses();
        updateDashboardStats();
        
        alert(`Successfully enrolled in ${course.title}!`);
        showPage('dashboard');
    }
}

function startLearning(courseId) {
    if (!currentUser) {
        alert('Please login to access courses');
        showPage('login');
        return;
    }
    
    const course = enrolledCoursesData.find(c => c.id === courseId);
    if (!course) {
        alert('Please enroll in this course first!');
        return;
    }
    
    showPage('learning');
    currentLesson = 0;
    renderLessons();
    loadLesson(0);
}

// ==================== LESSON FUNCTIONS ====================
function selectLesson(index) {
    currentLesson = index;
    renderLessons();
    loadLesson(index);
}

function loadLesson(index) {
    const lesson = lessonsData[index];
    if (!lesson) return;

    const titleEl = document.getElementById('lessonTitle');
    const durationEl = document.getElementById('lessonDuration');
    const instructorEl = document.getElementById('lessonInstructor');
    const descEl = document.getElementById('lessonDescription');

    if (titleEl) titleEl.textContent = lesson.title;
    if (durationEl) durationEl.textContent = lesson.duration;
    if (instructorEl) instructorEl.textContent = currentUser ? currentUser.name : 'Instructor';
    if (descEl) {
        descEl.innerHTML = `<p>This lesson covers important concepts about ${lesson.title.toLowerCase()}. Watch the video and download the resources below to enhance your learning experience.</p>`;
    }
}

function nextLesson() {
    if (currentLesson < lessonsData.length - 1) {
        // Mark current lesson as completed
        lessonsData[currentLesson].completed = true;
        
        // Update course progress
        updateCourseProgress();
        
        // Move to next lesson
        currentLesson++;
        selectLesson(currentLesson);
    } else {
        alert('Congratulations! You have completed all lessons in this course! 🎉');
    }
}

function previousLesson() {
    if (currentLesson > 0) {
        currentLesson--;
        selectLesson(currentLesson);
    }
}

function updateProgress() {
    const completed = lessonsData.filter(l => l.completed).length;
    const total = lessonsData.length;
    const percentage = Math.round((completed / total) * 100);

    const progressFill = document.getElementById('courseProgress');
    const progressText = document.getElementById('progressText');

    if (progressFill) progressFill.style.width = percentage + '%';
    if (progressText) progressText.textContent = percentage + '% Complete';
}

function updateCourseProgress() {
    const completed = lessonsData.filter(l => l.completed).length;
    const total = lessonsData.length;
    const percentage = Math.round((completed / total) * 100);
    
    // Update enrolled course progress
    if (enrolledCoursesData.length > 0) {
        enrolledCoursesData[0].progress = percentage;
        saveUserToStorage(currentUser);
        updateDashboardStats();
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('lessonsSidebar');
    sidebarOpen = !sidebarOpen;
    
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
}

// ==================== AUTHENTICATION ====================
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    currentUser = {
        name: email.split('@')[0],
        email: email,
        role: 'student'
    };

    saveUserToStorage(currentUser);
    updateUIForLoggedInUser();
    showPage('dashboard');
    alert('Login successful! Welcome back!');
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const role = document.getElementById('userRole').value;

    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return;
    }

    currentUser = {
        name: name,
        email: email,
        role: role
    };

    saveUserToStorage(currentUser);
    updateUIForLoggedInUser();
    
    if (role === 'instructor') {
        showPage('instructor');
    } else {
        showPage('dashboard');
    }
    
    alert('Account created successfully! Welcome to Elite LMS!');
}

function logout() {
    currentUser = null;
    enrolledCoursesData = [];
    clearUserStorage();
    updateUIForLoggedOutUser();
    showPage('home');
    alert('Logged out successfully');
}

function updateUIForLoggedInUser() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    const dashboardLink = document.getElementById('dashboardLink');
    const instructorLink = document.getElementById('instructorLink');

    if (loginBtn) loginBtn.style.display = 'none';
    if (signupBtn) signupBtn.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';
    if (userName) userName.textContent = currentUser.name;
    if (userAvatar) {
        userAvatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=dc2626&color=fff`;
    }
    if (dashboardLink) dashboardLink.style.display = 'block';
    
    if (instructorLink && currentUser.role === 'instructor') {
        instructorLink.style.display = 'block';
    }
}

function updateUIForLoggedOutUser() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const userMenu = document.getElementById('userMenu');
    const dashboardLink = document.getElementById('dashboardLink');
    const instructorLink = document.getElementById('instructorLink');

    if (loginBtn) loginBtn.style.display = 'block';
    if (signupBtn) signupBtn.style.display = 'block';
    if (userMenu) userMenu.style.display = 'none';
    if (dashboardLink) dashboardLink.style.display = 'none';
    if (instructorLink) instructorLink.style.display = 'none';
}

// ==================== DASHBOARD ====================
function updateDashboardStats() {
    const enrolledCount = document.getElementById('enrolledCount');
    const certificatesCount = document.getElementById('certificatesCount');
    const hoursLearned = document.getElementById('hoursLearned');
    const avgProgress = document.getElementById('avgProgress');
    
    const totalEnrolled = enrolledCoursesData.length;
    const completedCourses = enrolledCoursesData.filter(c => c.progress === 100).length;
    const totalHours = enrolledCoursesData.reduce((sum, c) => {
        const hours = parseInt(c.duration) || 0;
        return sum + Math.round(hours * (c.progress / 100));
    }, 0);
    const averageProgress = totalEnrolled > 0 
        ? Math.round(enrolledCoursesData.reduce((sum, c) => sum + c.progress, 0) / totalEnrolled)
        : 0;
    
    if (enrolledCount) enrolledCount.textContent = totalEnrolled;
    if (certificatesCount) certificatesCount.textContent = completedCourses;
    if (hoursLearned) hoursLearned.textContent = totalHours;
    if (avgProgress) avgProgress.textContent = averageProgress + '%';
}

// ==================== INSTRUCTOR FUNCTIONS ====================
function showTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Highlight button
    event.target.classList.add('active');
}

function handleCourseUpload(e) {
    e.preventDefault();
    alert('Course uploaded successfully! It will be reviewed by our team and published soon.');
    e.target.reset();
}

// ==================== SEARCH & FILTER ====================
function filterCourses(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const container = document.getElementById('allCourses');
    if (!container) return;

    let filtered = coursesData;
    if (category !== 'all') {
        filtered = coursesData.filter(course => course.category === category);
    }

    container.innerHTML = filtered.map(course => createCourseCard(course)).join('');
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const container = document.getElementById('allCourses');
    if (!container) return;

    const filtered = coursesData.filter(course => 
        course.title.toLowerCase().includes(searchTerm) ||
        course.instructor.toLowerCase().includes(searchTerm) ||
        course.category.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm)
    );

    container.innerHTML = filtered.map(course => createCourseCard(course)).join('');
}

// ==================== MOBILE MENU ====================
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==================== DEMO NOTIFICATIONS ====================
console.log('%c🎓 Elite LMS - Loaded Successfully!', 'color: #dc2626; font-size: 20px; font-weight: bold;');
console.log('%cFully functional frontend with local storage persistence', 'color: #10b981; font-size: 14px;');