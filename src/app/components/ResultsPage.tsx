import { motion } from 'motion/react';
import {
  Sparkles,
  TrendingUp,
  BookOpen,
  Briefcase,
  Code,
  DollarSign,
  ArrowRight,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Badge } from '@/app/components/ui/badge';
import { DomainScore } from '@/app/utils/recommendation';

interface ResultsPageProps {
  topDomain: DomainScore;
  alternativeDomains: DomainScore[];
  insights: string[];
  onRestart: () => void;
}

export function ResultsPage({
  topDomain,
  alternativeDomains,
  insights,
  onRestart,
}: ResultsPageProps) {
  const domain = topDomain.domain;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen p-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 shadow-2xl"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Your Perfect Match!</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Based on your responses, we've identified your ideal technical domain
          </p>
        </motion.div>

        {/* Main Result Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 md:p-12 mb-8 border-2 border-blue-500 shadow-2xl bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
            <div className="flex items-start gap-6 mb-8">
              <div className="text-6xl">{domain.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {domain.name}
                  </h2>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  >
                    {topDomain.percentage}% Match
                  </Badge>
                </div>
                <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                  {domain.description}
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {domain.longDescription}
                </p>
              </div>
            </div>

            {/* Match Strength */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Match Strength
                </span>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {topDomain.percentage}%
                </span>
              </div>
              <Progress value={topDomain.percentage} className="h-3" />
            </div>

            {/* Key Insights */}
            <div className="bg-white dark:bg-gray-900/50 rounded-2xl p-6 mb-8">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                Why This Domain is Perfect for You
              </h3>
              <div className="space-y-3">
                {insights.map((insight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <ChevronRight className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 dark:text-gray-300">{insight}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Salary Range</p>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">
                    {domain.salaryRange}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Market Demand</p>
                  <p className="font-bold text-lg text-gray-900 dark:text-white">
                    {domain.demandLevel}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Detailed Information Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Key Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 h-full">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-500" />
                Key Skills to Master
              </h3>
              <div className="flex flex-wrap gap-2">
                {domain.keySkills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="px-3 py-1.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Career Paths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 h-full">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-500" />
                Career Paths
              </h3>
              <ul className="space-y-2">
                {domain.careerPaths.map((path, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <ArrowRight className="w-4 h-4 text-purple-500" />
                    {path}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Popular Tools */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 h-full">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-green-500" />
                Popular Tools & Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {domain.popularTools.map((tool, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="px-3 py-1.5 border-green-500 text-green-700 dark:text-green-400"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Learning Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 h-full">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-orange-500" />
                Recommended Learning Resources
              </h3>
              <ul className="space-y-2">
                {domain.learningResources.map((resource, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                  >
                    <ArrowRight className="w-4 h-4 text-orange-500" />
                    {resource}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>

        {/* Alternative Recommendations */}
        {alternativeDomains.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-6">Other Great Matches for You</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {alternativeDomains.map((altDomain, index) => (
                <Card
                  key={altDomain.domain.id}
                  className="p-6 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-4xl mb-3">{altDomain.domain.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{altDomain.domain.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {altDomain.domain.description}
                  </p>
                  <div className="mb-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">Match</span>
                      <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {altDomain.percentage}%
                      </span>
                    </div>
                    <Progress value={altDomain.percentage} className="h-2" />
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Button
            onClick={onRestart}
            variant="outline"
            size="lg"
            className="px-8 py-6 rounded-full"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Take Assessment Again
          </Button>
        </motion.div>
      </div>
    </div>
  );
}