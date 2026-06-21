import taskManagerDesktop from '../assets/projects/task-manager-desktop.webp';
import taskManagerMobile from '../assets/projects/task-manager-mobile.webp';
import weatherAppDesktop from '../assets/projects/weather-app-desktop.webp';
import weatherAppMobile from '../assets/projects/weather-app-mobile.webp';
import ecommerceDesktop from '../assets/projects/ecommerce-ui-desktop.webp';
import ecommerceMobile from '../assets/projects/ecommerce-ui-mobile.webp';
import expenseTrackerDesktop from '../assets/projects/expense-tracker-desktop.webp';
import expenseTrackerMobile from '../assets/projects/expense-tracker-mobile.webp';
import quizAppDesktop from '../assets/projects/quiz-app-desktop.webp';
import quizAppMobile from '../assets/projects/quiz-app-mobile.webp';
import aiPromptDesktop from '../assets/projects/ai-prompt-assistant-desktop.webp';
import aiPromptMobile from '../assets/projects/ai-prompt-assistant-mobile.webp';

export const projects = [
  {
    id: 1,
    title: 'React Task Manager',
    description:
      'A responsive task management app for adding, editing, deleting, completing, and filtering daily tasks with localStorage support.',
    techStack: ['React.js', 'JavaScript', 'CSS', 'localStorage'],
    desktopImage: taskManagerDesktop,
    mobileImage: taskManagerMobile,
    liveLink: 'https://khawar-task-manager.netlify.app/'
  },
  {
    id: 2,
    title: 'Weather Search App',
    description:
      'A weather application that shows current weather details by city name, including temperature, humidity, condition, and location information.',
    techStack: ['React.js', 'JavaScript', 'REST API', 'CSS'],
    desktopImage: weatherAppDesktop,
    mobileImage: weatherAppMobile,
    liveLink: 'https://khawar-weather-app.netlify.app/'
  },
  {
    id: 3,
    title: 'Mini E-Commerce UI',
    description:
      'A product listing interface with product cards, category filtering, search, price display, cart interactions, and responsive layouts.',
    techStack: ['React.js', 'JavaScript', 'CSS', 'Fake Store API'],
    desktopImage: ecommerceDesktop,
    mobileImage: ecommerceMobile,
    liveLink: 'https://khawar-ecommerce-ui.netlify.app/'
  },
  {
    id: 4,
    title: 'Expense Tracker Dashboard',
    description:
      'A simple dashboard for tracking income, expenses, balance totals, and transaction history with persistent browser storage.',
    techStack: ['React.js', 'JavaScript', 'CSS', 'localStorage'],
    desktopImage: expenseTrackerDesktop,
    mobileImage: expenseTrackerMobile,
    liveLink: 'https://khawar-expense-tracker.netlify.app/'
  },
  {
    id: 5,
    title: 'Quiz Application',
    description:
      'An interactive quiz app with multiple-choice questions, score tracking, progress display, result summary, and restart functionality.',
    techStack: ['React.js', 'JavaScript', 'CSS'],
    desktopImage: quizAppDesktop,
    mobileImage: quizAppMobile,
    liveLink: 'https://khawar-quiz-app.netlify.app/'
  },
  {
    id: 6,
    title: 'AI Prompt Assistant UI',
    description:
      'A modern prompt assistant interface for writing, improving, copying, and organizing prompts with saved prompt history.',
    techStack: ['React.js', 'JavaScript', 'CSS', 'AI UI'],
    desktopImage: aiPromptDesktop,
    mobileImage: aiPromptMobile,
    liveLink: 'https://khawar-ai-prompt-assistant.netlify.app/'
  }
];
