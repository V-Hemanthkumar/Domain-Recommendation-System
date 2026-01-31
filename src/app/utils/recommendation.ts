import { Answer } from '@/app/data/questions';
import { techDomains, TechDomain } from '@/app/data/domains';

export interface DomainScore {
  domain: TechDomain;
  score: number;
  percentage: number;
}

export interface RecommendationResult {
  topDomain: DomainScore;
  alternativeDomains: DomainScore[];
  allScores: DomainScore[];
}

export function calculateRecommendation(answers: Answer[]): RecommendationResult {
  // Aggregate weights from all answers
  const domainScores: Record<string, number> = {};

  answers.forEach((answer) => {
    Object.entries(answer.weights).forEach(([domain, weight]) => {
      domainScores[domain] = (domainScores[domain] || 0) + weight;
    });
  });

  // Convert to array and sort by score
  const scoredDomains: DomainScore[] = Object.entries(domainScores)
    .map(([domainId, score]) => {
      const domain = techDomains[domainId];
      return {
        domain,
        score,
        percentage: 0, // Will be calculated below
      };
    })
    .sort((a, b) => b.score - a.score);

  // Calculate percentages based on top score
  const maxScore = scoredDomains[0]?.score || 1;
  scoredDomains.forEach((item) => {
    item.percentage = Math.round((item.score / maxScore) * 100);
  });

  // Get top recommendation and alternatives
  const topDomain = scoredDomains[0];
  const alternativeDomains = scoredDomains.slice(1, 4);

  return {
    topDomain,
    alternativeDomains,
    allScores: scoredDomains,
  };
}

export function getMatchInsights(topDomain: DomainScore, answers: Answer[]): string[] {
  const insights: string[] = [];

  // Analyze answer patterns to generate personalized insights
  const percentage = topDomain.percentage;

  if (percentage >= 90) {
    insights.push(
      `Exceptional match! Your responses show a strong alignment with ${topDomain.domain.name}.`
    );
  } else if (percentage >= 75) {
    insights.push(
      `Great match! You have a solid foundation for success in ${topDomain.domain.name}.`
    );
  } else {
    insights.push(
      `Good fit! ${topDomain.domain.name} aligns well with your interests and skills.`
    );
  }

  // Add domain-specific insights
  const domainId = topDomain.domain.id;

  if (domainId === 'web-dev') {
    insights.push(
      'Your interest in building user interfaces and rapid prototyping makes you ideal for web development.'
    );
  } else if (domainId === 'ml-ai') {
    insights.push(
      'Your analytical mindset and interest in data patterns position you well for AI/ML.'
    );
  } else if (domainId === 'cybersecurity') {
    insights.push(
      'Your focus on security and problem-solving aligns perfectly with cybersecurity roles.'
    );
  } else if (domainId === 'cloud-devops') {
    insights.push(
      'Your interest in optimization and infrastructure makes you a great fit for DevOps.'
    );
  } else if (domainId === 'mobile-dev') {
    insights.push(
      'Your preference for consumer-facing products suits mobile development perfectly.'
    );
  } else if (domainId === 'game-dev') {
    insights.push(
      'Your creative approach and interest in immersive experiences align with game development.'
    );
  } else if (domainId === 'data-science') {
    insights.push(
      'Your analytical skills and data-driven mindset are perfect for data science.'
    );
  } else if (domainId === 'blockchain') {
    insights.push(
      'Your interest in decentralized systems and emerging tech fits blockchain development.'
    );
  } else if (domainId === 'iot') {
    insights.push(
      'Your hands-on approach and interest in connected systems suit IoT development.'
    );
  } else if (domainId === 'ar-vr') {
    insights.push(
      'Your passion for immersive experiences makes AR/VR an excellent choice for you.'
    );
  }

  insights.push(
    `The demand for ${topDomain.domain.name} professionals is ${topDomain.domain.demandLevel.toLowerCase()}, offering excellent career opportunities.`
  );

  return insights;
}
