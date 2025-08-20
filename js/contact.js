document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const feedbackEl = document.getElementById('form-feedback');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        
        if (name === '' || email === '' || message === '') {
            feedbackEl.textContent = 'Please fill out all fields.';
            feedbackEl.style.color = 'red';
            return; 
        }
        if (!email.includes('@') || !email.includes('.')) {
            feedbackEl.textContent = 'Please enter a valid email address.';
            feedbackEl.style.color = 'red';
            return;
        }
        const feedbackData = {
            name: name,
            email: email,
            message: message,
            date: new Date().toLocaleString()
        };
        let allFeedback = JSON.parse(localStorage.getItem('userFeedback')) || [];
        allFeedback.push(feedbackData);
        localStorage.setItem('userFeedback', JSON.stringify(allFeedback));
        feedbackEl.textContent = 'Thank you for your message! We have received it.';
        feedbackEl.style.color = 'green';
        form.reset(); 
    });


    // --- 2. FAQ Accordion Logic 
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            
        
            question.classList.toggle('active');
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
});