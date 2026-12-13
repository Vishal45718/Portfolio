import React, { useMemo, useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0"
        aria-hidden="true"
      >
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const rawWords = text.split(' ');
    const totalChars = text.replace(/ /g, '').length || 1;
    let cursor = 0;

    return rawWords.map((word) => {
      const chars = Array.from(word).map((char) => {
        const start = cursor / totalChars;
        const end = (cursor + 1) / totalChars;
        cursor += 1;
        return { char, range: [start, end] as [number, number] };
      });
      return { word, chars };
    });
  }, [text]);

  return (
    <p ref={containerRef} className={className} style={style} aria-label={text}>
      {words.map((item, wordIdx) => (
        <React.Fragment key={`${wordIdx}-${item.word}`}>
          <span className="inline-block whitespace-nowrap">
            {item.chars.map((c, charIdx) => (
              <Character
                key={`${wordIdx}-${charIdx}`}
                char={c.char}
                progress={scrollYProgress}
                range={c.range}
              />
            ))}
          </span>
          {wordIdx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </p>
  );
};
