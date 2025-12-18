// Mock Data simulating an API
const courses = [
    { id: 1, title: "Modern Web Development", instructor: "Sarah Miller", price: "Free", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400", quiz: { q: "What does DOM stand for?", a: "Document Object Model" } },
    { id: 2, title: "UI/UX Fundamentals", instructor: "James Chen", price: "Premium", img: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?w=400", quiz: { q: "What color space is for web?", a: "RGB" } },
    { id: 3, title: "Data Science Python", instructor: "Dr. Ana Reed", price: "Free", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400", quiz: { q: "Which library is for dataframes?", a: "Pandas" } }
];

let enrolled = [];

// Initialize Page
function renderCatalog(filter = "") {
    const grid = document.getElementById('course-grid');
    const filtered = courses.filter(c => c.title.toLowerCase().includes(filter.toLowerCase()));
    
    grid.innerHTML = filtered.map(c => `
        <div class="course-card">
            <img src="${c.img}" alt="${c.title}">
            <div class="card-content">
                <h3>${c.title}</h3>
                <p>Instructor: ${c.instructor}</p>
                <button onclick="enroll(${c.id})" ${isEnrolled(c.id) ? 'disabled' : ''} class="enroll-btn">
                    ${isEnrolled(c.id) ? 'Already Enrolled' : 'Enroll Now'}
                </button>
            </div>
        </div>
    `).join('');
}

function isEnrolled(id) {
    return enrolled.some(c => c.id === id);
}

// Enrollment Logic
function enroll(id) {
    const course = courses.find(c => c.id === id);
    enrolled.push({ ...course, progress: 0, score: null });
    updateDashboard();
    renderCatalog();
    alert(`Enrolled in ${course.title}!`);
}

// Section Switching
function showSection(section) {
    document.querySelectorAll('.view').forEach(v => v.style.display = 'none');
    document.getElementById(`${section}-section`).style.display = 'block';
}

// Dashboard Update
function updateDashboard() {
    const list = document.getElementById('enrolled-list');
    document.getElementById('enrolledCount').innerText = enrolled.length;
    
    list.innerHTML = enrolled.map(c => `
        <div class="course-card" style="margin-bottom:20px; display:flex; padding:15px; align-items:center;">
            <div style="flex:1">
                <h4>${c.title}</h4>
                <div class="progress-container"><div class="progress-bar" style="width: ${c.progress}%"></div></div>
            </div>
            <button onclick="takeQuiz(${c.id})" style="margin-left:20px">Take Quiz</button>
        </div>
    `).join('');
}

// Quiz System
function takeQuiz(id) {
    const course = enrolled.find(c => c.id === id);
    const modal = document.getElementById('quiz-modal');
    const body = document.getElementById('quiz-body');

    body.innerHTML = `
        <h3>Quiz: ${course.title}</h3>
        <p>${course.quiz.q}</p>
        <input type="text" id="quizAns" placeholder="Your answer...">
        <button onclick="submitQuiz(${id})">Submit</button>
    `;
    modal.style.display = 'flex';
}

function submitQuiz(id) {
    const ans = document.getElementById('quizAns').value;
    const course = enrolled.find(c => c.id === id);
    
    if (ans.toLowerCase() === course.quiz.a.toLowerCase()) {
        course.progress = 100;
        alert("Correct! Course Completed.");
    } else {
        alert("Incorrect answer. Try again!");
    }
    
    document.getElementById('quiz-modal').style.display = 'none';
    updateDashboard();
}

// Search Listener
document.getElementById('courseSearch').addEventListener('input', (e) => {
    renderCatalog(e.target.value);
});

// Start
renderCatalog();