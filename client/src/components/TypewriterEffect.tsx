import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TypewriterEffectProps {
  words: string[];
  speed?: number;
  delay?: number;
}

export default function TypewriterEffect({ words, speed = 100, delay = 0 }: TypewriterEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    let timeout: NodeJS.Timeout;

    const handleTypewrite = () => {
      if (!isDeleting) {
        if (displayedText.length < currentWord.length) {
          setDisplayedText(currentWord.slice(0, displayedText.length + 1));
        } else {
          // Pause before deleting
          timeout = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }

      timeout = setTimeout(handleTypewrite, isDeleting ? speed / 2 : speed);
    };

    timeout = setTimeout(handleTypewrite, delay);

    return () => clearTimeout(timeout);
  }, [displayedText, currentWordIndex, isDeleting, words, speed, delay]);

  return (
    <motion.span
      className="text-accent font-bold"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="ml-1"
      >
        |
      </motion.span>
    </motion.span>
  );
}
