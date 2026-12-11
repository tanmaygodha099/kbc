import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import data from './data/questions.json';
import Stage from './components/Stage.jsx';
import Home from './pages/Home.jsx';
import Quiz from './pages/Quiz.jsx';
import Result from './pages/Result.jsx';
import { currentQuestion, summary } from './lib/quiz.js';
import { play } from './lib/sound.js';

// Game state lives only in memory: a page refresh always returns to the home screen,
// so a game can never resume in a half-answered or wrong state.
export default function App() {
  const [screen, setScreen] = useState({ name: 'home' });
  const [round, setRound] = useState(0); // forces a fresh game on Play Again
  const sets = data.sets;
  const setById = (id) => sets.find((s) => s.setId === id);

  const start = useCallback((setId, shuffled) => {
    play('intro');
    setRound((r) => r + 1);
    setScreen({ name: 'quiz', setId, shuffled });
  }, []);

  const finish = useCallback((game) => {
    setScreen((s) => ({
      name: 'result',
      setId: s.setId,
      shuffled: s.shuffled,
      result: { stats: summary(game), lastQuestion: currentQuestion(game), selected: game.selected },
    }));
  }, []);

  const home = useCallback(() => setScreen((s) => ({ name: 'home', setId: s.setId, shuffled: s.shuffled })), []);

  return (
    <>
      <Stage />
      <div className="relative z-10 min-h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen.name === 'quiz' ? `quiz-${round}` : screen.name}
            className="min-h-dvh"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {screen.name === 'home' && (
              <Home sets={sets} initialSetId={screen.setId} initialShuffled={screen.shuffled} onStart={start} />
            )}
            {screen.name === 'quiz' && (
              <Quiz set={setById(screen.setId)} shuffled={screen.shuffled} onFinish={finish} onExit={home} />
            )}
            {screen.name === 'result' && (
              <Result
                result={screen.result}
                set={setById(screen.setId)}
                onPlayAgain={() => start(screen.setId, screen.shuffled)}
                onHome={home}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
