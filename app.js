// ==========================================================================
// Time Balance App JavaScript (Julia Geneberg)
// ==========================================================================

// Handle Offer Selection & Smooth Scroll to Contact Form
function setupOfferSelection() {
    const selectBtns = document.querySelectorAll('.select-offer-btn');
    const contactSelect = document.getElementById('contactOffer');
    const contactSection = document.getElementById('kontakt');

    selectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const chosenOffer = btn.getAttribute('data-offer');

            if (contactSelect && chosenOffer) {
                contactSelect.value = chosenOffer;
            }

            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Handle Contact Form Submission with honest error handling
window.handleContactSubmit = async function(e) {
    e.preventDefault();

    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('formSuccessMessage');
    const errorMsg = document.getElementById('formErrorMessage');
    const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
    const originalBtnText = submitBtn ? submitBtn.innerText : 'Nachricht absenden';

    if (errorMsg) {
        errorMsg.style.display = 'none';
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Wird gesendet...';
    }

    const formData = new FormData(contactForm);

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
            if (contactForm && successMsg) {
                contactForm.style.display = 'none';
                successMsg.style.display = 'block';
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        throw new Error(result.message || 'Absenden fehlgeschlagen');
    } catch (err) {
        console.error('Kontaktformular-Fehler:', err);
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerText = originalBtnText;
        }
    }
};

// Dynamic Footer Year
function setupYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// Check URL for ?success=true to show confirmation message
function checkSuccessURL() {
    if (window.location.search.includes('success=true')) {
        const contactForm = document.getElementById('contactForm');
        const successMsg = document.getElementById('formSuccessMessage');
        if (contactForm && successMsg) {
            contactForm.style.display = 'none';
            successMsg.style.display = 'block';
            setTimeout(() => {
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupOfferSelection();
    setupYear();
    checkSuccessURL();
});
