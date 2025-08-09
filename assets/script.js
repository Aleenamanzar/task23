const plans = [
    {
        name: "Starter",
        monthly: "Free",
        yearly: "Free",
        features: [
            "Access to basic resources",
            "Community support",
            "Certificate on completion",
            "Flexible schedule",
            "No mentor guidance",
            "Limited projects"
        ],
        recommended: false
    },
    {
        name: "Pro",
        monthly: "PKR 499/mo",
        yearly: "PKR 4999/yr",
        features: [
            "All Starter features",
            "Dedicated mentor",
            "Weekly live sessions",
            "Project reviews",
            "Career guidance",
            "Priority support"
        ],
        recommended: true
    },
    {
        name: "Advanced",
        monthly: "PKR 999/mo",
        yearly: "PKR 9999/yr",
        features: [
            "All Pro features",
            "1-on-1 coaching",
            "Internship placement help",
            "Advanced projects",
            "Personalized feedback",
            "Lifetime access"
        ],
        recommended: false
    }
];

const pricingSection = document.querySelector('.pricing-section');
const togglePricing = document.getElementById('togglePricing');
let yearly = false;
let selectedCard = null;

function renderCards() {
    pricingSection.innerHTML = '';
    plans.forEach((plan, idx) => {
        const card = document.createElement('div');
        card.className = 'pricing-card' + (plan.recommended ? ' featured' : '') + (selectedCard === idx ? ' selected' : '');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', plan.name + ' plan');
        card.addEventListener('click', () => selectCard(idx));
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') selectCard(idx);
        });
        if (plan.recommended) {
            const badge = document.createElement('div');
            badge.className = 'recommended-badge';
            badge.textContent = 'Most Popular';
            card.appendChild(badge);
        }
        const title = document.createElement('div');
        title.className = 'plan-title';
        title.textContent = plan.name;
        card.appendChild(title);
        const price = document.createElement('div');
        price.className = 'plan-price';
        price.textContent = yearly ? plan.yearly : plan.monthly;
        card.appendChild(price);
        const features = document.createElement('ul');
        features.className = 'plan-features';
        plan.features.forEach(f => {
            const li = document.createElement('li');
            li.textContent = f;
            features.appendChild(li);
        });
        card.appendChild(features);
        const btn = document.createElement('button');
        btn.className = 'cta-btn';
        btn.textContent = 'Get Started';
        btn.addEventListener('click', e => {
            e.stopPropagation();
            openModal();
            selectCard(idx);
        });
        card.appendChild(btn);
        pricingSection.appendChild(card);
    });
}

function selectCard(idx) {
    selectedCard = idx;
    renderCards();
}

togglePricing.addEventListener('change', () => {
    yearly = togglePricing.checked;
    renderCards();
});

// Modal logic
const modal = document.getElementById('modal');
const closeModalBtn = document.querySelector('.modal .close');
function openModal() {
    modal.style.display = 'flex';
}
function closeModal() {
    modal.style.display = 'none';
}
closeModalBtn.addEventListener('click', closeModal);
window.addEventListener('click', e => {
    if (e.target === modal) closeModal();
});
window.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

// Scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Initial render
renderCards();
