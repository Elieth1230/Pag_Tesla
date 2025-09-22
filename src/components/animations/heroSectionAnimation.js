import gsap from 'gsap';

export function animateHeroSection({ section, video, title, subtitle, btn }) {
  if (section) {
    gsap.from(section, {
      opacity: 0,
      scale: 1.05,
      duration: 1.2,
      ease: 'power2.out',
    });
  }
  if (video) {
    gsap.from(video, {
      opacity: 0,
      scale: 1.1,
      duration: 1.2,
      delay: 0.2,
      ease: 'power2.out',
    });
  }
  if (title) {
    gsap.from(title, {
      opacity: 0,
      y: -40,
      duration: 1.2,
      delay: 0.3,
      ease: 'power2.out',
    });
  }
  if (subtitle) {
    gsap.from(subtitle, {
      opacity: 0,
      y: 40,
      duration: 1.2,
      delay: 0.5,
      ease: 'power2.out',
    });
  }
  if (btn) {
    gsap.from(btn, {
      opacity: 0,
      scale: 0.8,
      duration: 1.2,
      delay: 0.7,
      ease: 'power2.out',
    });
  }
}
