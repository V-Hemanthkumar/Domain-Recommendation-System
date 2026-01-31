export interface QuestionOption {
  id: string;
  text: string;
  description?: string;
  weights: Record<string, number>;
}

export interface Question {
  id: string;
  category: string;
  text: string;
  options: QuestionOption[];
}

export interface Answer {
  questionId: string;
  selectedOption: string;
  weights: Record<string, number>;
}

export const questions: Question[] = [
  {
    id: 'q1',
    category: 'Programming Interest',
    text: 'What type of programming challenges excite you the most?',
    options: [
      {
        id: 'q1a',
        text: 'Building beautiful, interactive user interfaces',
        description: 'Creating visually appealing and responsive designs',
        weights: {
          'web-dev': 3,
          'mobile-dev': 2,
          'game-dev': 1,
        },
      },
      {
        id: 'q1b',
        text: 'Working with data, patterns, and predictions',
        description: 'Analyzing datasets and building predictive models',
        weights: {
          'ml-ai': 3,
          'data-science': 3,
          'cybersecurity': 1,
        },
      },
      {
        id: 'q1c',
        text: 'Optimizing systems and infrastructure',
        description: 'Improving performance, scalability, and reliability',
        weights: {
          'cloud-devops': 3,
          'cybersecurity': 2,
          'iot': 1,
        },
      },
      {
        id: 'q1d',
        text: 'Creating immersive digital experiences',
        description: 'Building games, simulations, or virtual worlds',
        weights: {
          'game-dev': 3,
          'ar-vr': 3,
          'web-dev': 1,
        },
      },
    ],
  },
  {
    id: 'q2',
    category: 'Problem-Solving Approach',
    text: 'How do you prefer to solve complex problems?',
    options: [
      {
        id: 'q2a',
        text: 'Through visual design and user-centered thinking',
        description: 'Focus on aesthetics and user experience',
        weights: {
          'web-dev': 2,
          'mobile-dev': 2,
          'ar-vr': 1,
        },
      },
      {
        id: 'q2b',
        text: 'Using mathematical models and algorithms',
        description: 'Applying logic and computational thinking',
        weights: {
          'ml-ai': 3,
          'data-science': 2,
          'blockchain': 2,
        },
      },
      {
        id: 'q2c',
        text: 'By analyzing security vulnerabilities and threats',
        description: 'Identifying and mitigating risks',
        weights: {
          'cybersecurity': 3,
          'blockchain': 2,
          'cloud-devops': 1,
        },
      },
      {
        id: 'q2d',
        text: 'Through automation and process optimization',
        description: 'Creating efficient workflows and pipelines',
        weights: {
          'cloud-devops': 3,
          'iot': 2,
          'data-science': 1,
        },
      },
    ],
  },
  {
    id: 'q3',
    category: 'Technical Skills',
    text: 'Which technical area are you most comfortable with?',
    options: [
      {
        id: 'q3a',
        text: 'Frontend technologies and frameworks',
        description: 'HTML, CSS, JavaScript, React, Vue, etc.',
        weights: {
          'web-dev': 3,
          'mobile-dev': 2,
        },
      },
      {
        id: 'q3b',
        text: 'Statistics, mathematics, and data analysis',
        description: 'Python, R, statistical modeling',
        weights: {
          'data-science': 3,
          'ml-ai': 3,
        },
      },
      {
        id: 'q3c',
        text: 'Networking, servers, and infrastructure',
        description: 'Linux, networking protocols, cloud platforms',
        weights: {
          'cloud-devops': 3,
          'cybersecurity': 2,
          'iot': 1,
        },
      },
      {
        id: 'q3d',
        text: 'Graphics programming and 3D modeling',
        description: 'Unity, Unreal Engine, graphics APIs',
        weights: {
          'game-dev': 3,
          'ar-vr': 3,
        },
      },
    ],
  },
  {
    id: 'q4',
    category: 'Project Preference',
    text: 'What type of projects would you enjoy building?',
    options: [
      {
        id: 'q4a',
        text: 'Consumer-facing apps and websites',
        description: 'Products used by millions of people daily',
        weights: {
          'web-dev': 3,
          'mobile-dev': 3,
        },
      },
      {
        id: 'q4b',
        text: 'Intelligent systems that learn and adapt',
        description: 'Chatbots, recommendation engines, AI assistants',
        weights: {
          'ml-ai': 3,
          'data-science': 2,
        },
      },
      {
        id: 'q4c',
        text: 'Decentralized and blockchain applications',
        description: 'Cryptocurrencies, smart contracts, DeFi',
        weights: {
          'blockchain': 3,
          'cybersecurity': 1,
        },
      },
      {
        id: 'q4d',
        text: 'Smart devices and connected systems',
        description: 'Home automation, wearables, sensors',
        weights: {
          'iot': 3,
          'mobile-dev': 1,
          'cloud-devops': 1,
        },
      },
    ],
  },
  {
    id: 'q5',
    category: 'Learning Style',
    text: 'What learning approach resonates with you?',
    options: [
      {
        id: 'q5a',
        text: 'Quick prototyping and immediate visual feedback',
        description: 'See changes instantly as you code',
        weights: {
          'web-dev': 2,
          'mobile-dev': 2,
          'game-dev': 2,
        },
      },
      {
        id: 'q5b',
        text: 'Research papers and theoretical concepts',
        description: 'Deep dive into academic literature',
        weights: {
          'ml-ai': 3,
          'data-science': 2,
          'blockchain': 2,
        },
      },
      {
        id: 'q5c',
        text: 'Hands-on experimentation with hardware',
        description: 'Building physical systems and circuits',
        weights: {
          'iot': 3,
          'ar-vr': 1,
        },
      },
      {
        id: 'q5d',
        text: 'Security challenges and capture-the-flag exercises',
        description: 'Solving puzzles and breaking systems ethically',
        weights: {
          'cybersecurity': 3,
          'blockchain': 1,
        },
      },
    ],
  },
  {
    id: 'q6',
    category: 'Career Goals',
    text: 'What kind of impact do you want to make?',
    options: [
      {
        id: 'q6a',
        text: 'Improve user experiences and digital interactions',
        description: 'Make technology more accessible and enjoyable',
        weights: {
          'web-dev': 2,
          'mobile-dev': 2,
          'ar-vr': 2,
        },
      },
      {
        id: 'q6b',
        text: 'Solve real-world problems with data insights',
        description: 'Drive business decisions and innovation',
        weights: {
          'data-science': 3,
          'ml-ai': 2,
        },
      },
      {
        id: 'q6c',
        text: 'Protect systems and user privacy',
        description: 'Ensure safety in the digital world',
        weights: {
          'cybersecurity': 3,
          'blockchain': 2,
        },
      },
      {
        id: 'q6d',
        text: 'Build scalable and reliable infrastructure',
        description: 'Enable other developers and systems to thrive',
        weights: {
          'cloud-devops': 3,
          'iot': 1,
        },
      },
    ],
  },
  {
    id: 'q7',
    category: 'Technology Interest',
    text: 'Which emerging technology excites you most?',
    options: [
      {
        id: 'q7a',
        text: 'Progressive Web Apps and modern frameworks',
        description: 'Next.js, React Server Components, WebAssembly',
        weights: {
          'web-dev': 3,
          'mobile-dev': 1,
        },
      },
      {
        id: 'q7b',
        text: 'Neural networks and deep learning',
        description: 'Transformers, GANs, reinforcement learning',
        weights: {
          'ml-ai': 3,
          'data-science': 2,
        },
      },
      {
        id: 'q7c',
        text: 'Extended reality (XR) and metaverse',
        description: 'Virtual reality, augmented reality, mixed reality',
        weights: {
          'ar-vr': 3,
          'game-dev': 2,
        },
      },
      {
        id: 'q7d',
        text: 'Web3 and decentralized technologies',
        description: 'Ethereum, DAOs, NFTs, decentralized storage',
        weights: {
          'blockchain': 3,
          'cybersecurity': 1,
        },
      },
    ],
  },
  {
    id: 'q8',
    category: 'Work Environment',
    text: 'What type of work environment suits you best?',
    options: [
      {
        id: 'q8a',
        text: 'Fast-paced product teams with rapid iteration',
        description: 'Agile development, frequent releases',
        weights: {
          'web-dev': 2,
          'mobile-dev': 3,
          'cloud-devops': 1,
        },
      },
      {
        id: 'q8b',
        text: 'Research-oriented with longer development cycles',
        description: 'Experimentation, testing hypotheses',
        weights: {
          'ml-ai': 3,
          'data-science': 3,
          'ar-vr': 1,
        },
      },
      {
        id: 'q8c',
        text: 'Creative studios focused on entertainment',
        description: 'Game studios, media companies',
        weights: {
          'game-dev': 3,
          'ar-vr': 2,
        },
      },
      {
        id: 'q8d',
        text: 'Security-focused with compliance requirements',
        description: 'Financial, healthcare, or government sectors',
        weights: {
          'cybersecurity': 3,
          'blockchain': 2,
          'cloud-devops': 1,
        },
      },
    ],
  },
];
