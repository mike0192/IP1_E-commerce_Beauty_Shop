// Contact form (front end only: nothing is sent yet)
$('#form').onsubmit = e => {
  e.preventDefault();
  let ok = true;
  e.target.querySelectorAll('input, textarea').forEach(field => {
    const valid = field.value.trim() && field.checkValidity();
    field.nextElementSibling.textContent = valid ? '' :
      field.type === 'email' ? 'Enter an email like name@example.com' : `Enter your ${field.name}`;
    field.setAttribute('aria-invalid', !valid);
    if (!valid) ok = false;
  });
  $('#sent').textContent = ok ? 'Form checked. Connect a server to send it.' : '';
  if (ok) e.target.reset();
};
