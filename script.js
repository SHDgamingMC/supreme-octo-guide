

// Simulate live heart rate data
setInterval(() => {
    const bpm = Math.floor(Math.random() * (85 - 70 + 1)) + 70;
    document.getElementById('bpm-val').innerText = bpm;
}, 3000);


// Function to animate the counting
function startCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The higher the number, the slower the count

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                // Formatting for large numbers (e.g., 15k+)
                if (target >= 1000) {
                    counter.innerText = (target / 1000).toFixed(1) + "K+";
                } else {
                    counter.innerText = target + "+";
                }
            }
        };
        updateCount();
    });
}

// Trigger counters when the section is scrolled into view
const statsSection = document.querySelector('#impact');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(statsSection); // Only run the animation once
        }
    });
}, { threshold: 0.5 });

observer.observe(statsSection);

function toggleMobileMenu() {
    const navLinks = document.getElementById('nav-links');
    const bars = document.querySelectorAll('.bar');
    
    navLinks.classList.toggle('active');
    
    // Animate hamburger into an 'X'
    bars[0].style.transform = navLinks.classList.contains('active') 
        ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    bars[1].style.transform = navLinks.classList.contains('active') 
        ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
}

// make some waves.
var ocean = document.getElementById("ocean"),
    waveWidth = 10,
    waveCount = Math.floor(window.innerWidth/waveWidth),
    docFrag = document.createDocumentFragment();

for(var i = 0; i < waveCount; i++){
  var wave = document.createElement("div");
  wave.className += " wave";
  docFrag.appendChild(wave);
  wave.style.left = i * waveWidth + "px";
  wave.style.webkitAnimationDelay = (i/100) + "s";
}

ocean.appendChild(docFrag);



