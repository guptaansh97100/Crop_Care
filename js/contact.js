'use strict';

// Contact Form Validation
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('contact-status');
  if (!form || !statusBox) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (message) {
      input.classList.add('invalid');
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      input.classList.remove('invalid');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }

  function showStatus(type, text) {
    statusBox.hidden = false;
    statusBox.className = type === 'success' ? 'alert alert-success' : 'alert alert-error';
    statusBox.textContent = text;
  }

  // Clear field errors when the user starts typing again
  [
    [nameInput, 'error-name'],
    [emailInput, 'error-email'],
    [subjectInput, 'error-subject'],
    [messageInput, 'error-message']
  ].forEach(function (pair) {
    pair[0].addEventListener('input', function () {
      showFieldError(pair[0], pair[1], '');
      statusBox.hidden = true;
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;

    if (name.length < 2) {
      showFieldError(nameInput, 'error-name', 'Please enter your name (at least 2 characters).');
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      showFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
      isValid = false;
    }

    if (subject.length < 3) {
      showFieldError(subjectInput, 'error-subject', 'Please enter a subject.');
      isValid = false;
    }

    if (message.length < 10) {
      showFieldError(messageInput, 'error-message', 'Please write a message (at least 10 characters).');
      isValid = false;
    }

    if (!isValid) {
      showStatus('error', 'Please correct the highlighted fields above.');
      return;
    }

    showStatus(
      'success',
      'Thank you, ' + name + '! Your message has been validated. (Note: This is a frontend-only project, so no real email is sent.)'
    );
    form.reset();
  });
});
