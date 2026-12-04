const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');

  menuToggle.setAttribute(
    'aria-expanded',
    navLinks.classList.contains('open')
  );
});

document.querySelectorAll('#navLinks a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
  });
});

// Automatically display the current year
document.getElementById('year').textContent =
  new Date().getFullYear();

// School portals
const panel = document.getElementById('portalPanel');

document.querySelectorAll('[data-portal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.portal;

    document.getElementById('portalTitle').textContent =
      type === 'Results'
        ? 'Results checking'
        : type + ' portal';

    document.getElementById('portalIdLabel').textContent =
      type === 'Parent'
        ? 'Parent / guardian ID'
        : type === 'Staff'
          ? 'Staff ID'
          : 'Student admission number';

    panel.hidden = false;

    panel.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });
});

// Close portal panel
document.getElementById('panelClose').addEventListener('click', () => {
  panel.hidden = true;
});

// Demonstration portal form
document.getElementById('portalForm').addEventListener('submit', e => {
  e.preventDefault();

  alert(
    'Demo only: connect a secure backend, database and verified accounts before enabling login or results checking.'
  );
});

// Contact form demonstration
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();

  const name = e.currentTarget.elements.name.value.trim();

  document.getElementById('contactFeedback').textContent =
    'Thank you, ' + name +
    '. This demo does not send or store messages yet.';

  e.currentTarget.reset();
});
const applyBtn = document.getElementById("applyBtn");
const admissionForm = document.getElementById("admission-form");

applyBtn.addEventListener("click", function() {
    admissionForm.hidden = !admissionForm.hidden;

    if (!admissionForm.hidden) {
        admissionForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
});