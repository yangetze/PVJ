// ============================================
// FAQ DATA
// ============================================
const faqData = [
    {
        "question": "¿Cuándo se realizó la edición 2026?",
        "answer": "Del 24 al 28 de agosto de 2026, en el Campamento Nacional Bautista, Campo Carabobo, Valencia."
    },
    {
        "question": "¿Para qué edades fue la edición 2026?",
        "answer": "La edición 2026 estuvo dirigida a jóvenes de 14 a 25 años."
    },
    {
        "question": "¿Cuándo abren las próximas inscripciones?",
        "answer": "Publicaremos aquí las fechas y las inscripciones de la próxima edición cuando estén confirmadas."
    }
];

// ============================================
// FAQ RENDERING
// ============================================
function renderFAQ() {
    const faqContainer = document.getElementById('faqContainer');
    if (!faqContainer) return;

    faqData.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <div class="faq-question" data-index="${index}">
                <span class="faq-question-text">${faq.question}</span>
                <div class="faq-toggle"></div>
            </div>
            <div class="faq-answer">
                <div class="faq-answer-content">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `;

        faqContainer.appendChild(faqItem);
    });

    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function () {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');

            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', renderFAQ);
