import { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children, className = '', animation = 'up', delay = 0, threshold = 0.1 }) => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before the element fully enters viewport
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  // Map simple animation names to the classes defined in index.css
  // index.css classes:
  // .reveal -> fade in up (translateY 30px)
  // .reveal-left -> fade in from left
  // .reveal-right -> fade in from right
  // .reveal-scale -> fade in scale
  let animClass = 'reveal';
  if (animation === 'left') {
    animClass = 'reveal-left';
  } else if (animation === 'right') {
    animClass = 'reveal-right';
  } else if (animation === 'scale') {
    animClass = 'reveal-scale';
  }

  const style = delay ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref}
      className={`${animClass} ${isRevealed ? 'revealed' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
