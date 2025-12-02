import React, { useEffect } from "react";

export default function CircleCarousel() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const zoomText = document.querySelector('.zoom-text');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const scrollContainer = document.querySelector('.scroll-container');
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const carouselScene = document.querySelector('#carouselScene');
    const header = document.querySelector('.header');
    const items = document.querySelectorAll('.carousel-item');
    const progressDots = document.getElementById('progressDots');

    if (!scrollContainer || !carouselScene || !items.length) return;

    const numItems = items.length;
    let currentRotation = 0;
    let targetRotation = 0;
    const angleStep = 360 / numItems;
    const radius = 450;

    // Create progress dots
    for (let i = 0; i < numItems; i++) {
      const dot = document.createElement('div');
      dot.className = 'progress-dot';
      progressDots.appendChild(dot);
    }
    const dots = document.querySelectorAll('.progress-dot');

    function updateCarousel3D() {
      items.forEach((item, index) => {
        const angle = (angleStep * index + currentRotation) * (Math.PI / 180);

        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - radius;

        // Scale based on z position (closer = larger)
        const normalizedZ = (z + radius) / (radius * 2);
        const scale = 0.6 + normalizedZ * 0.7;

        // Opacity based on position
        const opacity = 0.4 + normalizedZ * 0.6;

        // Brightness based on position
        const brightness = 0.6 + normalizedZ * 0.4;

        item.style.transform = `translate3d(${x}px, 0, ${z}px) scale(${scale})`;
        item.style.opacity = opacity;
        item.style.filter = `brightness(${brightness})`;
        item.style.zIndex = Math.round(normalizedZ * 100);

        // Update active dot
        const currentIndex = Math.round(-currentRotation / angleStep) % numItems;
        const normalizedIndex = (currentIndex + numItems) % numItems;
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === normalizedIndex);
        });
      });
    }

    function lerp(start, end, factor) {
      return start + (end - start) * factor;
    }

    let rafId;
    function animate() {
      currentRotation = lerp(currentRotation, targetRotation, 0.08);
      updateCarousel3D();
      rafId = requestAnimationFrame(animate);
    }

    function updateOnScroll() {
      const scrollPercentage = window.scrollY / (scrollContainer.offsetHeight - window.innerHeight);
      const clampedScroll = Math.min(Math.max(scrollPercentage, 0), 1);

      // Delay the animation start - only begin after 20% of scroll
      const adjustedScroll = Math.max(0, (clampedScroll - 0.2) / 0.8);

      // Text zoom phase (0.2 - 0.45 of total scroll)
      const textPhase = Math.min(adjustedScroll / 0.3, 1);
      const scale = 0.5 + (textPhase * 2);
      const opacity = textPhase < 0.75 ? 1 : Math.max(0, 1 - ((textPhase - 0.75) / 0.25));

      if (zoomText) {
        zoomText.style.transform = `scale(${scale})`;
        zoomText.style.opacity = opacity;
      }

      // Show carousel after text fades (0.45+ of total scroll)
      if (adjustedScroll > 0.3) {
        carouselWrapper && carouselWrapper.classList.add('visible');
        header && header.classList.add('visible');
        progressDots && progressDots.classList.add('visible');

        // Calculate rotation based on scroll
        // One complete rotation only
        const carouselPhase = (adjustedScroll - 0.3) / 0.7;
        const totalRotation = 360; // One complete rotation
        const rotation = Math.min(carouselPhase, 1) * totalRotation;
        targetRotation = -rotation;

      } else {
        carouselWrapper && carouselWrapper.classList.remove('visible');
        header && header.classList.remove('visible');
        progressDots && progressDots.classList.remove('visible');
      }

      // Hide scroll indicator
      if (window.scrollY > 100) {
        scrollIndicator && scrollIndicator.classList.add('hidden');
      } else {
        scrollIndicator && scrollIndicator.classList.remove('hidden');
      }
    }

    // Click to rotate to item
    const itemClickHandlers = [];
    items.forEach((item, index) => {
      const handler = () => { targetRotation = -index * angleStep; };
      item.addEventListener('click', handler);
      itemClickHandlers.push({ item, handler });
    });

    // Keyboard navigation
    const keyHandler = (e) => {
      if (carouselWrapper && carouselWrapper.classList.contains('visible')) {
        if (e.key === 'ArrowRight') {
          targetRotation -= angleStep;
        } else if (e.key === 'ArrowLeft') {
          targetRotation += angleStep;
        }
      }
    };
    document.addEventListener('keydown', keyHandler);

    window.addEventListener('scroll', updateOnScroll);
    updateOnScroll();
    updateCarousel3D();
    animate();

    // cleanup
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      document.removeEventListener('keydown', keyHandler);
      itemClickHandlers.forEach(({ item, handler }) => item.removeEventListener('click', handler));
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <div className="scroll-container">
        {/* TEXT SECTION */}
        <div className="text-container">
          <div className="zoom-text">
            <span className="word">From</span>
            <span className="word">Land</span>
            <span className="word">to</span>
            <span className="word">Water</span>
            <span className="word">to</span>
            <span className="word">Sky,</span>
            <span className="word">Our</span>
            <span className="word">high</span>
            <span className="word">Octane</span>
            <span className="word">challenges</span>
            <span className="word">are</span>
            <br />
            <span className="word">built</span>
            <span className="word">to</span>
            <span className="word">test</span>
            <span className="word">your</span>
            <span className="word">body,</span>
            <span className="word">mind,</span>
            <span className="word">and</span>
            <span className="word">spirit.</span>
          </div>
        </div>

        {/* HEADER */}
        <div className="header">
          <a
  href="https://beastdrive.in/contact-us/"
  target="_blank"
  rel="noopener noreferrer"
>
          <div className="nav-buttons">
            <button className="btn">REGISTER NOW</button>
            
          </div>
          </a>
        </div>

        {/* CAROUSEL SECTION */}
        <div className="carousel-wrapper">
          <div className="carousel-container">
            <div className="carousel-scene" id="carouselScene">
              <div className="carousel-item">
                <img src="https://hips.hearstapps.com/hmg-prod/images/august-2023-brandenburg-klaistow-several-participants-news-photo-1706292848.jpg?crop=1.00xw:0.753xh;0,0&resize=1200:*" alt="DevOps" />
                <div className="label">Obstacle Races</div>
              </div>
              <div className="carousel-item">
                <img src="https://ww2.kqed.org/app/uploads/sites/10/2023/08/GettyImages-1242795552-1920x1280.jpg" />
                <div className="label">Mud Run</div>
              </div>
              <div className="carousel-item">
                <img src="https://www.transparentlabs.com/cdn/shop/articles/image1_1_985e1ff8-6709-4f15-a39f-28a5c282e780_1200x1200.jpg?v=1748023325" alt="AI/ML" />
                <div className="label">City Qualifiers</div>
              </div>
              <div className="carousel-item">
                <img src="https://www.thrillophilia.com/blog/wp-content/uploads/2021/10/1-12-2-scaled.jpg" alt="Web Dev" />
                <div className="label">Adventure Road Trips
(3000+ KM)</div>
              </div>
              <div className="carousel-item">
                <img src="https://storage.googleapis.com/mytour-prod/blog/extreme-sports-experience-airbaloon-tandem-paragliding-and-skydiving_2019-10-shutterstock_680492971-min.jpg" alt="Mobile" />
                <div className="label">Sky Dives & Extreme Sport</div>
              </div>
              <div className="carousel-item">
                <img src="https://news.uchicago.edu/sites/default/files/styles/gallery/public/images/2018-05/sjyeprhvxi1007820110114.jpg?h=944f5cba&itok=n3LOWzaI" alt="Cloud" />
                <div className="label">writing quiz</div>
              </div>
            </div>
          </div>
        </div>

        {/* PROGRESS DOTS */}
        <div className="progress-dots" id="progressDots"></div>

        <div className="scroll-indicator">Scroll to explore</div>
      </div>

      <style>{`
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            background: #0a0a0a;
            overflow-x: hidden;
        }

        .scroll-container {
            height: 500vh;
            position: relative;
        }

        /* TEXT SECTION */
        .text-container {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            pointer-events: none;
            z-index: 10;
        }

        .zoom-text {
            font-size: 3rem;
            font-weight: 300;
            text-align: center;
            line-height: 1.4;
            color: #fff;
            transform: scale(0.5);
            opacity: 1;
            transition: all 0.1s ease-out;
            max-width: 90%;
        }

        @media (min-width: 768px) {
            .zoom-text {
                font-size: 4.5rem;
            }
        }

        @media (min-width: 1024px) {
            .zoom-text {
                font-size: 6rem;
            }
        }

        .word {
            display: inline-block;
            margin: 0 0.15em;
        }

        /* CAROUSEL SECTION */
        .carousel-wrapper {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.8s ease;
            perspective: 2000px;
            z-index: 5;
        }

        .carousel-wrapper.visible {
            opacity: 1;
        }

        .carousel-container {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            transform-style: preserve-3d;
        }

        .carousel-scene {
            position: relative;
            width: 320px;
            height: 420px;
            transform-style: preserve-3d;
            transition: transform 1.2s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .carousel-item {
            position: absolute;
            width: 320px;
            height: 420px;
            left: 50%;
            top: 50%;
            margin-left: -160px;
            margin-top: -210px;
            border-radius: 24px;
            
            border: 1px solid rgba(255, 255, 255, 0.1);
            overflow: hidden;
            transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1);
            cursor: pointer;
            box-shadow: 
                0 20px 60px rgba(0, 0, 0, 0.6),
                0 0 1px rgba(255, 255, 255, 0.1) inset;
            
            will-change: transform;
        }

        .carousel-item::before {
            content: '';
            position: absolute;
            inset: 0;
           
            pointer-events: none;
            z-index: 2;
        }

        .carousel-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.6s ease;
        }

        .carousel-item:hover img {
            transform: scale(1.05);
        }

        .carousel-item .label {
            position: absolute;
            bottom: 24px;
            right: 24px;
            background: rgba(0, 0, 0, 0.85);
            
            color: #fff;
            padding: 10px 20px;
            border-radius: 24px;
            font-size: 15px;
            font-weight: 600;
            z-index: 3;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        /* HEADER */
        .header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            padding: 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 100;
            opacity: 0;
            transition: opacity 0.8s ease;
        }

        .header.visible {
            opacity: 1;
        }

        .logo {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 24px;
            color: #000;
        }

        .nav-buttons {
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        .btn {
            background: #56164a;
            color: #fff;
            border: none;
            padding: 14px 32px;
            border-radius: 28px;
            font-weight: 600;
            font-size: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            
        }

        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 30px rgba(198, 247, 0, 0.5);
        }

        .menu-btn {
            background: #c6f700;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(198, 247, 0, 0.3);
        }

        .menu-btn:hover {
            transform: rotate(90deg) scale(1.05);
        }

        .scroll-indicator {
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            color: rgba(255, 255, 255, 0.5);
            font-size: 0.9rem;
            opacity: 1;
            transition: opacity 0.3s;
            z-index: 150;
        }

        .scroll-indicator.hidden {
            opacity: 0;
        }

        /* Progress indicator */
        .progress-dots {
            position: fixed;
            right: 3rem;
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            gap: 12px;
            z-index: 150;
            opacity: 0;
            transition: opacity 0.5s ease;
        }

        .progress-dots.visible {
            opacity: 1;
        }

        .progress-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transition: all 0.3s ease;
        }

        .progress-dot.active {
            background: #56164a;
            transform: scale(1.5);
        }
      `}</style>
    </div>
  );
}
