document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const submitBooking = document.getElementById('submitBooking');
    const bookingForm = document.getElementById('bookingForm');
    const serviceCards = document.getElementById('serviceCards');
    const testimonialCarousel = document.querySelector('#testimonialCarousel .carousel-inner');
    const serviceTypeSelect = document.getElementById('serviceType');
    const chatToggle = document.getElementById('chatToggle');
    const chatBox = document.getElementById('chatBox');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatMessages = document.getElementById('chatMessages');

    // Initialize AOS
    AOS.init();

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.custom-nav');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // Sample service data
    const services = [
        {
            id: 1,
            title: 'Home Cleaning',
            category: 'Cleaning',
            price: 49,
            rating: 4.8,
            reviews: 2500,
            image:'https://source.unsplash.com/300x200/?cleaning',
            discount: 20
        },

        
            {
                id: 2,
                title: 'Beauty',
                category: 'Facial',
                price: 49,
                rating: 4.8,
                reviews: 2500,
                image:'https://source.unsplash.com/300x200/?beuty',
                discount: 10
            }
        // Add more services here
    ];

    // Load services
    function loadServices(category = 'All') {
        const serviceCards = document.getElementById('serviceCards');
        serviceCards.innerHTML = '';
        
        const filteredServices = category === 'All' 
            ? services 
            : services.filter(service => service.category === category);
        
        filteredServices.forEach(service => {
            const card = `
                <div class="col-md-4 mb-4">
                    <div class="card service-card h-100">
                        <div class="position-relative">
                            <img src="${service.image}" class="card-img-top" alt="${service.title}">
                            ${service.discount ? `<span class="badge bg-primary position-absolute top-0 end-0 m-2">${service.discount}% OFF</span>` : ''}
                        </div>
                        <div class="card-body">
                            <h5 class="card-title">${service.title}</h5>
                            <div class="d-flex align-items-center mb-2">
                                <i class="bi bi-star-fill text-warning"></i>
                                <span class="ms-1">${service.rating} (${(service.reviews/1000).toFixed(1)}k+ reviews)</span>
                            </div>
                            <p class="card-text">Professional service starting from $${service.price}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="text-primary fw-bold">From $${service.price}</span>
                                <button class="btn btn-outline-primary btn-sm" onclick="openBookingModal('${service.title}')">Book Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            serviceCards.innerHTML += card;
        });
    }

    // Category filter functionality
    document.querySelectorAll('.category-filters .btn').forEach(button => {
        button.addEventListener('click', (e) => {
            // Remove active class from all buttons
            document.querySelectorAll('.category-filters .btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Add active class to clicked button
            e.target.classList.add('active');
            // Load filtered services
            loadServices(e.target.textContent);
        });
    });

    // Booking form handling
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        // Collect form data
        const formData = {
            service: document.getElementById('serviceType').value,
            date: document.getElementById('bookingDate').value,
            time: document.getElementById('bookingTime').value,
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            instructions: document.getElementById('instructions').value,
            gender: document.querySelector('input[name="gender"]:checked').id
        };
        
        // Here you would typically send this data to your backend
        console.log('Booking submitted:', formData);
        
        // Show success message
        alert('Booking submitted successfully!');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        modal.hide();
    });

    // Chat widget functionality
    chatToggle.addEventListener('click', () => {
        chatBox.classList.toggle('d-none');
    });

    chatClose.addEventListener('click', () => {
        chatBox.classList.add('d-none');
    });

    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            const messageElement = `
                <div class="mb-2 text-end">
                    <span class="badge bg-primary p-2">${message}</span>
                </div>
            `;
            chatMessages.innerHTML += messageElement;
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Simulate response (replace with actual backend integration)
            setTimeout(() => {
                const response = `
                    <div class="mb-2">
                        <span class="badge bg-secondary p-2">Thanks for your message! Our team will respond shortly.</span>
                    </div>
                `;
                chatMessages.innerHTML += response;
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1000);
        }
    }

    chatSend.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Initialize the page
    document.addEventListener('DOMContentLoaded', function() {
        loadServices();
        // Set minimum date for booking to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('bookingDate').min = today;
    });

    // Initialize tooltips
    const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltips.forEach(tooltip => new bootstrap.Tooltip(tooltip));

    // Initialize testimonial carousel with autoplay
    const testimonialCarousel = new bootstrap.Carousel(document.getElementById('testimonialCarousel'), {
        interval: 5000,
        touch: true
    });

    // Form validation for booking modal
    const bookingForm = document.getElementById('bookingForm');
    const submitBooking = document.getElementById('submitBooking');

    submitBooking.addEventListener('click', function(e) {
        if (!bookingForm.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        }
        bookingForm.classList.add('was-validated');
    });

    // Video modal handling
    const videoModal = document.getElementById('videoModal');
    videoModal.addEventListener('hidden.bs.modal', function () {
        const iframe = videoModal.querySelector('iframe');
        const videoSrc = iframe.src;
        iframe.src = '';
        iframe.src = videoSrc;
    });
});
// Typing effect for hero section
const texts = ['Home Services', 'Cleaning', 'Repairs', 'Maintenance'];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    
    document.querySelector('.typed-text').textContent = letter;
    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000);
    } else {
        setTimeout(type, 100);
    }
}

// Start the typing effect
document.addEventListener('DOMContentLoaded', () => {
    type();
});

// Smooth scroll for scroll indicator
document.querySelector('.scroll-indicator').addEventListener('click', () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: 'smooth'
    });
});