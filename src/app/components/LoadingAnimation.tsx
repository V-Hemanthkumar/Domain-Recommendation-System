import { motion } from 'motion/react';
import { Brain } from 'lucide-react';

const analysisSteps = [
  'Evaluating your technical interests...',
  'Analyzing problem-solving approach...',
  'Matching skills with domains...',
  'Calculating compatibility scores...',
  'Generating personalized insights...',
];

export function LoadingAnimation() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 shadow-2xl"
        >
          <Brain className="w-12 h-12 text-white" />
        </motion.div>
        
        <motion.h2
          className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Analyzing Your Responses
        </motion.h2>
        
        <div className="space-y-2 mb-6">
          {analysisSteps.map((step, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2,
                delay: index * 0.3,
                repeat: Infinity,
                repeatDelay: (analysisSteps.length - index - 1) * 0.3,
              }}
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              {step}
            </motion.p>
          ))}
        </div>
        
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex items-center justify-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <div className="w-2 h-2 rounded-full bg-purple-500" />
          <div className="w-2 h-2 rounded-full bg-pink-500" />
        </motion.div>
      </div>
    </div>
  );
}