import {
  renderHeader,
  renderFooter,
  initRevealObserver
} from '../components/shell.js';

renderHeader('contact');
renderFooter();

const form = document.getElementById('project-enquiry-form');
const serviceSelect = document.getElementById('service');
const statusEl = document.getElementById('form-status');

// Pre-select service if passed via URL (?service=...)
const params = new URLSearchParams(window.location.search);
const preselectedService = params.get('service');
if (preselectedService && serviceSelect) {
  const matchOption = Array.from(serviceSelect.options).find(
    (opt) => opt.value.toLowerCase() === preselectedService.toLowerCase()
  );
  if (matchOption) {
    serviceSelect.value = matchOption.value;
  }
}

function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`${fieldId}-error`);
  if (errorEl) errorEl.textContent = message;
  if (input) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const company = document.getElementById('company').value.trim();
    const service = serviceSelect ? serviceSelect.value : '';
    const budget = document.getElementById('budget').value;
    const description = document.getElementById('description').value.trim();

    let hasErrors = false;

    setFieldError('name', '');
    setFieldError('email', '');
    setFieldError('service', '');
    setFieldError('description', '');

    if (name.length < 2) {
      setFieldError('name', 'Please enter your full name.');
      hasErrors = true;
    }

    if (!validateEmail(email)) {
      setFieldError('email', 'Please enter a valid email address.');
      hasErrors = true;
    }

    if (!service) {
      setFieldError('service', 'Please select the primary service you need.');
      hasErrors = true;
    }

    if (description.length < 15) {
      setFieldError('description', 'Please share a brief overview of your project (at least 15 characters).');
      hasErrors = true;
    }

    if (hasErrors) {
      if (statusEl) {
        statusEl.className = 'form-status is-error';
        statusEl.textContent = 'Please review the highlighted fields before submitting.';
      }
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const summaryText = [
      `Project Enquiry — Eke Timileyin`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Business / Company: ${company || 'Not specified'}`,
      `Service Required: ${service}`,
      `Budget Range: ${budget || 'Not specified'}`,
      `Description: ${description}`
    ].join('\n');

    if (statusEl) {
      statusEl.className = 'form-status is-success';
      statusEl.innerHTML = `
        <strong>Enquiry brief validated and prepared.</strong><br>
        Because this portfolio runs as a static GitHub Pages site without a live form server connected yet, you can copy your formatted brief below or connect Formspree / a GoHighLevel webhook in <code>js/pages/contact.js</code>.<br><br>
        <button type="button" id="copy-brief-btn" class="btn btn--secondary btn--sm">Copy Formatted Brief</button>
      `;

      const copyBtn = document.getElementById('copy-brief-btn');
      if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(summaryText);
            copyBtn.textContent = 'Copied to Clipboard';
          } catch {
            copyBtn.textContent = 'Copy Failed — Select Manually';
          }
        });
      }
    }
  });
}

initRevealObserver();
