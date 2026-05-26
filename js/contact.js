/* ============================================================
   SYNENT NEXUS — CONTACT PAGE JAVASCRIPT
   contact.js: Scoping Forms and Saved Estimator Pre-fills
   ============================================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const serviceSelect = document.getElementById('service-select');
    const timelineSelect = document.getElementById('timeline-select');
    const messageInput = document.getElementById('message');
    const consentInput = document.getElementById('consent');

    const savedBanner = document.getElementById('saved-estimate-banner');
    const bannerPrice = document.getElementById('banner-price');
    const bannerClearBtn = document.getElementById('banner-clear-btn');

    if (!form) return;

    /* ------------------------------------------------------------------ */
    /* 1. SAVED CALCULATOR LOADER & POPULATOR                             */
    /* ------------------------------------------------------------------ */
    function loadSavedProjectData() {
      const stored = localStorage.getItem('sn-calculator-project');
      if (!stored) return;

      try {
        const state = JSON.parse(stored);
        if (!state || !state.total) return;

        // Auto-select dropdown service value
        if (state.service && state.service.val) {
          serviceSelect.value = state.service.val;
        }

        // Auto-select dropdown timeline speed value
        if (state.timeline && state.timeline.val) {
          timelineSelect.value = state.timeline.val;
        }

        // Setup itemized quote summary details text
        let addonsList = 'None selected';
        if (state.addons && state.addons.length > 0) {
          addonsList = state.addons.map(a => a.name).join(', ');
        }

        const formattedMessage = `Hello! I would like to request a formal quote for the following project layout estimated using the Project Budget Calculator:

[Estimate Subtotals Summary]
- Service Pillar: ${state.service.name}
- Scale Factor: ${state.scale.name}
- Delivery Speed: ${state.timeline.name}
- Optional Modules: ${addonsList}
- Total ball-park estimate: $${state.total.toLocaleString()}

Please reach out to me so we can schedule our diagnostics call.`;

        messageInput.value = formattedMessage;

        // Show banner alert
        if (savedBanner && bannerPrice) {
          bannerPrice.textContent = `$${state.total.toLocaleString()}`;
          savedBanner.style.display = 'flex';
        }

      } catch (err) {
        console.error('Error parsing stored project calculator memory:', err);
      }
    }

    // Reset saved configuration
    if (bannerClearBtn) {
      bannerClearBtn.addEventListener('click', () => {
        localStorage.removeItem('sn-calculator-project');
        if (savedBanner) {
          savedBanner.style.display = 'none';
        }
        form.reset();
        window.showToast('Config Reset', 'Saved budget estimations have been cleared.', 'info');
      });
    }

    /* ------------------------------------------------------------------ */
    /* 2. STARK CLIENT-SIDE LIVE FORM VALIDATION                          */
    /* ------------------------------------------------------------------ */
    function evaluateField(input, errorMsgElement, validationFn) {
      const isValid = validationFn(input.value);
      if (isValid) {
        input.classList.remove('error');
        input.classList.add('success');
        errorMsgElement.classList.remove('visible');
      } else {
        input.classList.remove('success');
        input.classList.add('error');
        errorMsgElement.classList.add('visible');
      }
      return isValid;
    }

    const checkNotEmpty = val => val.trim().length > 0;
    const checkEmailPattern = val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
    const checkConsentChecked = () => consentInput.checked;

    // Attach listeners
    if (nameInput) {
      const nameErr = document.getElementById('name-error');
      nameInput.addEventListener('input', () => evaluateField(nameInput, nameErr, checkNotEmpty));
      nameInput.addEventListener('blur', () => evaluateField(nameInput, nameErr, checkNotEmpty));
    }

    if (emailInput) {
      const emailErr = document.getElementById('email-error');
      emailInput.addEventListener('input', () => evaluateField(emailInput, emailErr, checkEmailPattern));
      emailInput.addEventListener('blur', () => evaluateField(emailInput, emailErr, checkEmailPattern));
    }

    if (messageInput) {
      const msgErr = document.getElementById('message-error');
      messageInput.addEventListener('input', () => evaluateField(messageInput, msgErr, checkNotEmpty));
      messageInput.addEventListener('blur', () => evaluateField(messageInput, msgErr, checkNotEmpty));
    }

    if (consentInput) {
      const consentErr = document.getElementById('consent-error');
      const consentLabel = document.getElementById('consent-wrapper');
      consentInput.addEventListener('change', () => {
        const checked = checkConsentChecked();
        consentErr.classList.toggle('visible', !checked);
        if (consentLabel) {
          consentLabel.style.color = checked ? '' : '#EF4444';
        }
      });
    }

    /* ------------------------------------------------------------------ */
    /* 3. SUBMISSION HANDLING                                             */
    /* ------------------------------------------------------------------ */
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameErr = document.getElementById('name-error');
      const emailErr = document.getElementById('email-error');
      const msgErr = document.getElementById('message-error');
      const consentErr = document.getElementById('consent-error');
      const consentLabel = document.getElementById('consent-wrapper');

      const isNameValid = evaluateField(nameInput, nameErr, checkNotEmpty);
      const isEmailValid = evaluateField(emailInput, emailErr, checkEmailPattern);
      const isMsgValid = evaluateField(messageInput, msgErr, checkNotEmpty);
      const isConsentValid = checkConsentChecked();

      consentErr.classList.toggle('visible', !isConsentValid);
      if (consentLabel) {
        consentLabel.style.color = isConsentValid ? '' : '#EF4444';
      }

      const isValid = isNameValid && isEmailValid && isMsgValid && isConsentValid;

      if (!isValid) {
        // Focus first failing element
        if (!isNameValid) nameInput.focus();
        else if (!isEmailValid) emailInput.focus();
        else if (!isMsgValid) messageInput.focus();
        else if (!isConsentValid) consentInput.focus();

        window.showToast('Validation Error', 'Please adjust incorrect parameters.', 'error');
        return;
      }

      // Success dispatch trigger
      window.showToast('Submission Sent! ⚡', `Thank you, ${nameInput.value}! We have received your scope specifications.`, 'success');

      // Clear memory states
      localStorage.removeItem('sn-calculator-project');
      if (savedBanner) {
        savedBanner.style.display = 'none';
      }

      // Clear inputs
      form.reset();

      // Reset style templates
      [nameInput, emailInput, messageInput].forEach(field => {
        field.classList.remove('success', 'error');
      });
    });

    // Run on init
    loadSavedProjectData();
  });
})();

// refactor(contact): streamline field evaluation states and success animations
