import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { WelcomePage } from '@/app/components/WelcomePage';
import { QuestionnaireFlow } from '@/app/components/QuestionnaireFlow';
import { ResultsPage } from '@/app/components/ResultsPage';
import { ThemeToggle } from '@/app/components/ThemeToggle';
import { LoadingAnimation } from '@/app/components/LoadingAnimation';
import { BackgroundEffect } from '@/app/components/BackgroundEffect';
import { Answer } from '@/app/data/questions';
import {
  calculateRecommendation,
  getMatchInsights,
  RecommendationResult,
} from '@/app/utils/recommendation';

type AppStage = 'welcome' | 'questionnaire' | 'loading' | 'results';

export default function App() {
  const [stage, setStage] = useState<AppStage>('welcome');
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);
  const [insights, setInsights] = useState<string[]>([]);

  const handleStart = () => {
    setStage('questionnaire');
  };

  const handleBackToWelcome = () => {
    setStage('welcome');
  };

  const handleQuestionnaireComplete = (answers: Answer[]) => {
    setStage('loading');

    // Simulate AI processing with a brief delay for better UX
    setTimeout(() => {
      const result = calculateRecommendation(answers);
      const matchInsights = getMatchInsights(result.topDomain, answers);

      setRecommendation(result);
      setInsights(matchInsights);
      setStage('results');
    }, 2000);
  };

  const handleRestart = () => {
    setRecommendation(null);
    setInsights([]);
    setStage('welcome');
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        {/* Background Effect */}
        <BackgroundEffect />

        {/* Theme Toggle */}
        <div className="fixed top-6 right-6 z-50">
          <ThemeToggle />
        </div>

        {/* Main Content */}
        {stage === 'welcome' && <WelcomePage onStart={handleStart} />}

        {stage === 'questionnaire' && (
          <QuestionnaireFlow
            onComplete={handleQuestionnaireComplete}
            onBack={handleBackToWelcome}
          />
        )}

        {stage === 'loading' && <LoadingAnimation />}

        {stage === 'results' && recommendation && (
          <ResultsPage
            topDomain={recommendation.topDomain}
            alternativeDomains={recommendation.alternativeDomains}
            insights={insights}
            onRestart={handleRestart}
          />
        )}
      </div>
    </ThemeProvider>
  );
}