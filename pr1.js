const sections = document.querySelectorAll('.section');

sections.forEach((section, i) => {
  section.style.opacity = 0;
  section.style.transform = 'translateY(40px)';
});

const revealSections = () => {
  sections.forEach((section, i) => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      setTimeout(() => {
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        section.style.opacity = 1;
        section.style.transform = 'translateY(0)';
      }, i * 300);
    }
  });
};

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);


  document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

   
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();


    if (!name || !email || !phone || !message) {
      alert("Please fill all fields!");
      return;
    }

    
    alert(`Thanks, ${name}! Your message has been received.`);
    
   
    console.log({
      name,
      email,
      phone,
      message
    });

    
    document.getElementById('contactForm').reset();
  });


