import { useRef, useEffect, useState } from 'react';

function AnimateInView({ children, animation = 'anim-up', delay = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const delayStyle = delay > 0 ? { animationDelay: `${delay}s` } : {};
  const animClass = `${animation}${isVisible ? ' is-visible' : ''}`;

  return (
    <div ref={ref} className={animClass} style={delayStyle}>
      {children}
    </div>
  );
}

export default AnimateInView;