// Sends the contact form to the /api/contact serverless function.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    // Basic browser-side check (the server validates again).
    if (!form.checkValidity()) {
      status.textContent = 'Please fill in your name, a valid email, and a message.';
      return;
    }

    var data = Object.fromEntries(new FormData(form));
    status.textContent = 'Sending…';
    button.disabled = true;

    try {
      var res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        form.reset();
        status.textContent = 'Thanks! Your message has been sent.';
      } else if (res.status === 400) {
        status.textContent = 'Please check your name, email, and message, then try again.';
      } else {
        status.textContent = 'Sorry, something went wrong. Please try again later.';
      }
    } catch (err) {
      status.textContent = 'Could not reach the server. Please check your connection and try again.';
    } finally {
      button.disabled = false;
    }
  });
})();
