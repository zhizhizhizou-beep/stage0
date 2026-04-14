import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CleanBackgroundEdition from './screens/CleanBackgroundEdition';
import InteractiveVideo from './screens/InteractiveVideo';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('STAGE:0 - Clean Background Edition');
  const [direction, setDirection] = useState(1);

  const navigate = (screen: string, dir: number) => {
    setDirection(dir);
    setCurrentScreen(screen);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <AnimatePresence initial={false} custom={direction}>
        {currentScreen === 'STAGE:0 - Clean Background Edition' && (
          <motion.div
            key="screen1"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0 overflow-y-auto overflow-x-hidden"
          >
            <CleanBackgroundEdition onNavigate={() => navigate('STAGE:0 - Interactive Video', 1)} />
          </motion.div>
        )}
        {currentScreen === 'STAGE:0 - Interactive Video' && (
          <motion.div
            key="screen2"
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0 overflow-y-auto overflow-x-hidden"
          >
            <InteractiveVideo onNavigateBack={() => navigate('STAGE:0 - Clean Background Edition', -1)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
