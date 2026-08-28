/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Floating Rose Petals & Golden Stardust Particles Engine
 */

const ParticlesEngine = (function () {
  let canvas, ctx;
  let particles = [];
  let petals = [];
  let width, height;
  let animationFrameId;
  let isEnabled = true;

  // Particle configuration
  const TOTAL_PARTICLES = 35;
  const TOTAL_PETALS = 15;

  class StardustParticle {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;
      this.size = Math.random() * 2.2 + 0.8;
      this.speedY = Math.random() * 0.6 + 0.2;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.fadeSpeed = Math.random() * 0.01 + 0.005;
      this.fadeDirection = 1;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.opacity += this.fadeSpeed * this.fadeDirection;

      if (this.opacity >= 0.8) {
        this.fadeDirection = -1;
      } else if (this.opacity <= 0.1) {
        this.fadeDirection = 1;
      }

      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = "rgba(255, 243, 196, 0.8)";
      ctx.fill();
      ctx.restore();
    }
  }

  class RosePetal {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 12 + 8;
      this.speedY = Math.random() * 0.8 + 0.5;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.02;
      this.oscillation = Math.random() * Math.PI * 2;
      this.oscillationSpeed = Math.random() * 0.03 + 0.01;
      this.opacity = Math.random() * 0.35 + 0.25;
    }
    update() {
      this.oscillation += this.oscillationSpeed;
      this.y += this.speedY;
      this.x += this.speedX + Math.sin(this.oscillation) * 0.6;
      this.rotation += this.rotationSpeed;

      if (this.y > height + 20) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.beginPath();
      // Draw smooth petal shape
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(this.size / 2, -this.size / 2, this.size, 0, 0, this.size);
      ctx.bezierCurveTo(-this.size, 0, -this.size / 2, -this.size / 2, 0, 0);
      
      const grad = ctx.createLinearGradient(-this.size/2, -this.size/2, this.size/2, this.size);
      grad.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
      grad.addColorStop(0.6, `rgba(255, 245, 235, ${this.opacity * 0.9})`);
      grad.addColorStop(1, `rgba(245, 225, 205, ${this.opacity * 0.7})`);

      ctx.fillStyle = grad;
      ctx.shadowBlur = 4;
      ctx.shadowColor = "rgba(212, 175, 55, 0.2)";
      ctx.fill();
      ctx.restore();
    }
  }

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function loop() {
    if (!isEnabled) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    for (let i = 0; i < petals.length; i++) {
      petals[i].update();
      petals[i].draw();
    }

    animationFrameId = requestAnimationFrame(loop);
  }

  function init() {
    canvas = document.getElementById("particles-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");

    resize();
    window.addEventListener("resize", resize);

    // Populate particles & petals
    particles = [];
    petals = [];
    for (let i = 0; i < TOTAL_PARTICLES; i++) {
      particles.push(new StardustParticle());
    }
    for (let i = 0; i < TOTAL_PETALS; i++) {
      petals.push(new RosePetal());
    }

    loop();
  }

  return {
    init: init,
    toggle: function () {
      isEnabled = !isEnabled;
      if (isEnabled) loop();
    }
  };
})();
