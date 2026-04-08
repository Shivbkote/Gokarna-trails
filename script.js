document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value; // Get the raw phone number
            const packageInterest = document.getElementById('package').value;
            const dates = document.getElementById('dates').value;
            const numPeople = document.getElementById('num_people').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !email || !phone || !packageInterest || !numPeople) {
                formMessage.textContent = 'Please fill in all required fields.';
                formMessage.style.color = 'red';
                formMessage.style.display = 'block';
                return;
            }

            // --- WhatsApp Integration ---
            // Construct the message for WhatsApp
            const whatsappMessage = `
Hello Gokarna Trails Team,

I'd like to inquire about a booking:

Name: ${name}
Email: ${email}
WhatsApp Number: ${phone}
Interested In: ${packageInterest}
Preferred Dates: ${dates || 'Not specified'}
Number of People: ${numPeople}
Message/Requests: ${message || 'No additional message.'}

Please call me back to discuss further. Thank you!
            `.trim(); // .trim() removes leading/trailing whitespace

            // Encode the message for a URL
            const encodedMessage = encodeURIComponent(whatsappMessage);

            // The staff's WhatsApp number (replace with the actual number).
            // Example: For India, if the number is 9876543210, use '919876543210'
            // Make sure this number is correct and includes the country code without '+' or spaces.
            const staffWhatsappNumber = '919876543210'; // <--- IMPORTANT: REPLACE THIS WITH THE ACTUAL STAFF WHATSAPP NUMBER!

            // Construct the WhatsApp URL
            const whatsappUrl = `https://wa.me/${staffWhatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

            // Display a success message on the website
            formMessage.textContent = 'Your inquiry has been sent to WhatsApp! Our staff will call you shortly.';
            formMessage.style.color = 'green';
            formMessage.style.display = 'block';

            // Optionally, clear the form after submission
            bookingForm.reset();
        });
    }

    // Optional: Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Handle the case where the link is also a button like "Book Now!"
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });-

    // Simple scroll snapping for testimonials (can be enhanced with a library)
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    if (testimonialCarousel) {
        testimonialCarousel.addEventListener('wheel', (e) => {
            e.preventDefault();
            testimonialCarousel.scrollLeft += e.deltaY;
        }, { passive: false });
    }
});