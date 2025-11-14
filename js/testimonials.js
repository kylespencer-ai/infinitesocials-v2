// js/testimonials.js
const testimonials = [
    { text: "Ellis has been running my social media for the past 9 months and she is excellent...", author: "Skye — Skyefit PT" },
    { text: "I started working with Ellis at Infinite Socials just before Christmas, and she has been absolutely amazing!...", author: "Debbie — Hasen Kinder Designs" },
    { text: "I have been working with Ellis for the last couple of months and it has honestly been a game changer!...", author: "Laura — Drop It Like A Squat" }
  ];
  
  let current = 0;
  const quote = document.getElementById('quote');
  const author = document.getElementById('author');
  const dots = document.querySelectorAll('.dot');
  
  function show(i) {
    current = i;
    quote.textContent = `"${testimonials[i].text}"`;
    author.innerHTML = `<strong>${testimonials[i].author.split(' — ')[0]}</strong> — ${testimonials[i].author.split(' — ')[1]}`;
    dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }
  
  dots.forEach(d => d.addEventListener('click', () => show(+d.dataset.index)));
  setInterval(() => show((current + 1) % testimonials.length), 8000);
  show(0);