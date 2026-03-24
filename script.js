/* ============================================
   KUZA ELIMU DIGITAL SKILLS HUB
   JavaScript for Interactivity
   ============================================ */

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', function() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Get all nav links
    const navLinks = document.querySelectorAll('nav a');
    
    // Remove active class from all links
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to current page link
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
});

/* ============================================
   SEARCH FUNCTIONALITY (HOME PAGE)
   ============================================ */

function searchCourses() {
    // Get search input value
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    // Get all course cards
    const courseCards = document.querySelectorAll('.course-card');
    
    // Loop through each card
    courseCards.forEach(card => {
        const courseTitle = card.querySelector('.course-title').textContent.toLowerCase();
        const courseDescription = card.querySelector('.course-description').textContent.toLowerCase();
        
        // Check if search term matches title or description
        if (courseTitle.includes(searchTerm) || courseDescription.includes(searchTerm) || searchTerm === '') {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Allow search on Enter key
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', searchCourses);
    }
}

/* ============================================
   QUIZ FORM SUBMISSION
   ============================================ */

function submitQuiz() {
    // Question structure: each question should be in a div with class "question-block"
    const questions = [
        {
            correct: 'a', // Answer ID attribute
            weight: 1
        },
        {
            correct: 'b',
            weight: 1
        },
        {
            correct: 'c',
            weight: 1
        },
        {
            correct: 'd',
            weight: 1
        },
        {
            correct: 'a',
            weight: 1
        }
    ];
    
    let score = 0;
    let answered = 0;
    
    // Get all radio buttons
    const radioButtons = document.querySelectorAll('input[type="radio"]:checked');
    
    if (radioButtons.length === 0) {
        alert('Please answer all questions before submitting.');
        return;
    }
    
    // Check each question
    radioButtons.forEach((radio, index) => {
        if (index < questions.length) {
            const selectedValue = radio.value;
            if (selectedValue === questions[index].correct) {
                score += questions[index].weight;
            }
            answered++;
        }
    });
    
    // Calculate percentage
    const totalPoints = questions.length;
    const percentage = Math.round((score / totalPoints) * 100);
    
    // Show result
    showQuizResult(percentage, score, totalPoints);
}

function showQuizResult(percentage, score, total) {
    // Hide quiz form
    const quizForm = document.getElementById('quizForm');
    if (quizForm) {
        quizForm.style.display = 'none';
    }
    
    // Get or create result container
    let resultContainer = document.getElementById('quizResult');
    if (!resultContainer) {
        resultContainer = document.createElement('div');
        resultContainer.id = 'quizResult';
        document.querySelector('main').appendChild(resultContainer);
    }
    
    // Determine pass/fail
    const passed = percentage >= 70;
    const messageClass = passed ? '' : 'failed';
    const message = passed ? 'You passed this module! 🎉' : 'Please try again. You need 70% to pass.';
    
    // Display result
    resultContainer.className = 'result-container';
    resultContainer.innerHTML = `
        <h2>Quiz Results</h2>
        <div class="score-display">${percentage}%</div>
        <p>You answered <strong>${score}</strong> out of <strong>${total}</strong> questions correctly.</p>
        <div class="result-message ${messageClass}">${message}</div>
        <button class="btn mt-3" onclick="location.reload()">Take Quiz Again</button>
        <a href="index.html" class="btn btn-secondary mt-3" style="margin-left: 0.5rem;">Back to Home</a>
    `;
}

/* ============================================
   CONTACT FORM SUBMISSION
   ============================================ */

function submitContactForm(event) {
    event.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !message) {
        alert('Please fill in all fields.');
        return;
    }
    
    // In a real application, this would send data to a server
    // For this prototype, we just show a success message
    
    // Create success message
    const successMsg = document.createElement('div');
    successMsg.className = 'result-container';
    successMsg.innerHTML = `
        <h2>Message Sent Successfully!</h2>
        <p>Thank you, <strong>${name}</strong>!</p>
        <p>Your message has been recorded: "${message.substring(0, 50)}..."</p>
        <p style="color: var(--primary-color); font-weight: 600; margin-top: 1rem;">
            ✓ A local facilitator will contact you soon.
        </p>
        <button class="btn mt-3" onclick="location.reload()">Send Another Message</button>
    `;
    
    // Replace form with success message
    const form = document.getElementById('contactForm');
    if (form) {
        form.replaceWith(successMsg);
    }
    
    // Log form data (for demonstration)
    console.log('Contact Form Submitted:', { name, message, timestamp: new Date() });
}

/* ============================================
   INITIALIZE ALL FUNCTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Setup search functionality
    setupSearch();
    
    // Setup contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', submitContactForm);
    }
    
    // Log page loaded for debugging
    console.log('Kuza Elimu Digital Skills Hub loaded successfully!');
});

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Toggle elements visibility
function toggleElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.toggle('hidden');
    }
}

// Scroll to element smoothly
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}
