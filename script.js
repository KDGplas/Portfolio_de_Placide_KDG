// ====================
// LOADER avec Progress Bar (max 5s)
// ====================
window.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");

  let progress = 0;
  const interval = setInterval(() => {
    progress += 2; // +2% toutes les 100ms → 5s total
    if (progress > 100) progress = 100;

    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      document.body.classList.add("loaded");
    }
  }, 100);

  // Si la page est complètement chargée avant 5s → masque le loader immédiatement
  window.addEventListener("load", () => {
    clearInterval(interval);
    progressBar.style.width = "100%";
    progressText.textContent = "100%";
    setTimeout(() => {
      document.body.classList.add("loaded");
    }, 300);
  });
});

// ====================
// EFFET MACHINE À ÉCRIRE
// ====================
// ====================
// EFFET MACHINE À ÉCRIRE (MODIFIÉ)
// ====================
const text = "Étudiant en Génie Informatique, Développeur Web Passionné, Créateur de Solutions Innovantes, Toujours Curieux d'Apprendre.";
let i = 0;
function typeEffect() {
  if (i < text.length) {
    // Utilisation de innerHTML pour interpréter les balises <br>
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}
window.addEventListener("load", typeEffect);

// ====================
// SCROLL ANIMÉ
// ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

 
    // Menu Burger pour Mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    
    mobileMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileMenu.classList.toggle('active');
    });

// ====================
// COMPTEURS ANIMÉS
// ====================
const counters = document.querySelectorAll('.counter');
const speed = 100;
let started = false;

function animateCounters() {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 40);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

window.addEventListener('scroll', () => {
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  const rect = statsSection.getBoundingClientRect();
  if (!started && rect.top < window.innerHeight && rect.bottom >= 0) {
    animateCounters();
    started = true;
  }
});

 // Animation des compteurs
        document.addEventListener('DOMContentLoaded', function() {
            const counters = document.querySelectorAll('.counter');
            const speed = 200;
            
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const increment = target / speed;
                    
                    if (count < target) {
                        counter.innerText = Math.ceil(count + increment);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                
                // Démarrer l'animation lorsque l'élément est visible
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            updateCount();
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.5 });
                
                observer.observe(counter);
            });
        });

document.addEventListener('DOMContentLoaded', function() {
            const progressBars = document.querySelectorAll('.skill-progress');
            
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        });



// ====================
// MODE SOMBRE / CLAIR avec transition
// ====================
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.add("fade"); // fade-out

    setTimeout(() => {
      document.body.classList.toggle("light-mode");
      document.body.classList.remove("fade");
      document.body.classList.add("fade", "show"); // fade-in
      setTimeout(() => document.body.classList.remove("fade", "show"), 500);
    }, 300);

    themeToggle.textContent = document.body.classList.contains("light-mode") ? "🌞" : "🌙";
  });
}

// Script pour la soumission du formulaire
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs du formulaire
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simulation d'envoi (à remplacer par un vrai traitement)
            console.log('Données du formulaire:');
            console.log('Nom:', name);
            console.log('Email:', email);
            console.log('Sujet:', subject);
            console.log('Message:', message);
            
            // Affichage d'une alerte de confirmation
            alert('Merci pour votre message, ' + name + '! Je vous répondrai très bientôt.');
            
            // Réinitialisation du formulaire
            this.reset();
        });