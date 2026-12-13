import React from 'react';
import { HTMLMotionProps, motion } from 'framer-motion';

type MotionTag = 'div' | 'section' | 'header' | 'footer' | 'article' | 'p' | 'span' | 'nav';

// Cache motion.create() components so React keeps element identity across renders.
const motionTags = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  footer: motion.create('footer'),
  article: motion.create('article'),
  p: motion.create('p'),
  span: motion.create('span'),
  nav: motion.create('nav'),
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: MotionTag;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as = 'div',
}) => {
  const MotionComponent = motionTags[as] as React.ComponentType<HTMLMotionProps<'div'>>;

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};
