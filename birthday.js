
const userName = localStorage.getItem("username");
if (userName) {
  document.getElementById("title").textContent = `🎉🎉 Happy Birthday, ${userName}! 🎉🎉`;

  const lowerCaseName = userName.toLowerCase();
  
  const specialNames = ["angkearoth", "koy angkearoth", "kearoth"];

  if (specialNames.includes(lowerCaseName)) {
    
    const wishElement = document.querySelector('h2');
    
    if (wishElement) {
      wishElement.textContent = "I know you’ll reach every goal you set because your heart, passion, and determination are unstoppable. I’ll always be here cheering for you — today and every day.I fall deeper in love with you every day.";
      wishElement.classList.add('special-wish');
    }
  }
}

const music = document.getElementById('birthdayMusic');
const musicBtn = document.getElementById('musicBtn');
const celebrateBtn = document.getElementById('celebrateBtn');

let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (!isPlaying) {
    music.play().then(() => {
      isPlaying = true;
      musicBtn.textContent = "Mute Music";
      musicBtn.style.backgroundColor = "#9b59b6"; 
    }).catch(err => {
      console.log("Autoplay blocked, user must interact.");
    });
  } else {
    music.pause();
    isPlaying = false;
    musicBtn.textContent = "Play Music";
    musicBtn.style.backgroundColor = "#8e44ad"; 
  }
});

celebrateBtn.addEventListener('click', () => {
  generateConfetti();
  
  for (let i = 0; i < 6; i++) {
    fireworks.push(new Firework(Math.random() * canvas.width, Math.random() * (canvas.height / 2), randomColor()));
  }
});

function generateConfetti() {

  const confettiColors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
  const confettiCount = 100;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');
    
    confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.animationDelay = Math.random() * 3 + 's';
    
    if (Math.random() > 0.5) {
      confetti.style.width = '8px';
      confetti.style.height = '15px';
    } else {
      confetti.style.borderRadius = '50%';
    }

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}


const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Firework {
  constructor(x, y, colors) {
    this.x = x;
    this.y = y;
    this.colors = colors;
    this.particles = [];

    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * 2 * Math.PI,
        speed: Math.random() * 5 + 2,
        radius: Math.random() * 3 + 1,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        life: 100,
        opacity: 1 
      });
    }
  }

  draw() {
    this.particles.forEach(p => {
      ctx.save(); 
      ctx.globalAlpha = p.opacity; 
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore(); 
    });
  }

  update() {
    this.particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed + 1; 
      p.life -= 2;
      p.opacity = p.life / 100; 
      
      
      p.speed *= 0.98;
    });
    
    
    this.particles = this.particles.filter(p => p.life > 0);
  }

  isDead() {
    return this.particles.length === 0;
  }
}

let fireworks = [];

function randomColor() {
  
  const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
  return colors;
}

function animate() {
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  fireworks.forEach(f => {
    f.update();
    f.draw();
  });
  
  fireworks = fireworks.filter(f => !f.isDead());
  requestAnimationFrame(animate);
}


animate();


window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});




const balloonEmojis = ['🎈', '🎉', '🎊', '🎁', '💖', '🌟', '✨', '🥳'];
const balloonColors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#009688', '#4caf50', '#ffeb3b', '#ff9800'];


function createBalloon() {
    const balloon = document.createElement('div');
    balloon.classList.add('balloon');

    
    balloon.innerHTML = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
    balloon.style.color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
    
    
    balloon.style.fontSize = `${Math.random() * 30 + 40}px`; 
    balloon.style.left = Math.random() * 95 + 'vw'; 
    balloon.style.animationDelay = Math.random() * 2 + 's'; 
    
    document.body.appendChild(balloon);

    
    setTimeout(() => {
        balloon.remove();
    }, 7000);
}


setInterval(createBalloon, 1000);