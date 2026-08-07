export interface PortfolioItem {
  title: string;
  date: string;
  description: string;
  media: {
    type: 'image' | 'video';
    src: string;
  };
}

export const portfolioItems: PortfolioItem[] = [
  {
    title: "My first Landing Page - TrackinID",
    date: "September 2025",
    description: "This is the first Landing Page website i made on school, it's named TrackinID. TrackinID is a landing page I built to showcase a fleet management system designed to simplify how vehicle owners and companies monitor their operations in real time. The website highlights key features such as driver behavior monitoring, smart alert notifications, real-time vehicle tracking, and automated maintenance scheduling—all presented in a clean and interactive layout. By integrating all critical data into one centralized dashboard, TrackinID eliminates the need for multiple platforms, giving users an easy-to-understand, professional interface that emphasizes both functionality and modern design",
    media: { type: 'image', src: '/images/Screenshot 2025-10-04 123800.png' }
  },
  {
    title: "Project Replica ID [Canva]",
    date: "June 2024",
    description: "this is the project where i need to make a one website, and actually i got canva here, and i make canva here just like exactly same like the original canva, even it's not that perfect and not that fit as like the original canva, i have a skill in making a replica version of some web.",
    media: { type: 'image', src: '/images/image.png' }
  },
  {
    title: "My Old Minigame [Feeding Frenzy V4]",
    date: "September 2022",
    description: "Not to mention that i also make a minigames, especially this one, that was known as Feeding Frenzy, at the first time i made this, it's just for the old school project since i was in grade 7, but back then, i constantly update this minigame and surpsingly it gained a lot of views, i usually spend my time here on scratch a lot, and i have a skills on making some minigames.",
    media: { type: 'image', src: '/images/Screenshot 2025-10-03 232043.png' }
  },
  {
    title: "Project Hand Detection [ID]",
    date: "March 2023",
    description: "actually this project is just for fun, This project is a Hand Detection System built with Python, leveraging OpenCV and MediaPipe to track and recognize hand landmarks in real time using a webcam. The program detects and maps multiple hand points, allowing the system to recognize gestures such as raised fingers or specific hand positions. It includes a modular structure where the HandDetection class processes frames, extracts landmark data, and evaluates gestures. The system can be extended to trigger actions (like opening applications) based on detected hand gestures, making it a foundation for gesture-based interaction and automation.",
    media: { type: 'image', src: '/images/Screenshot (5209).png' }
  },
  {
    title: "Project Polri Mobile",
    date: "June 2026",
    description: "This interface is a responsive, user-friendly Public Incident Reporting Dashboard designed for a modern law enforcement portal to streamline how citizens file and track complaints. The layout features a personalized welcome banner displaying verified user credentials, a dynamic metrics panel with real-time status cards (tracking Total, In Progress, and Completed cases), and an intuitive empty-state interface with a clear Call-to-Action (CTA) button to encourage immediate report creation. Optimized for clarity and high accessibility, this dashboard ensures that users of all technical levels can effortlessly navigate the platform and securely communicate with authorities.",
    media: { type: 'image', src: '/images/Polri.png' }
  },
  {
    title: "Project Dino Website",
    date: "December 2025",
    description: "Dino Wallet is a modern digital donation box that automatically and systematically counts the amount of money collected. The app is designed to streamline the process of collecting, recording, and reporting donations, making it more transparent, efficient, and accurate. Dino's Wallet was created to allow us to voluntarily help those in need. It involves donating money without expecting anything in return. In a social context, donations are a form of compassion that plays a vital role in bringing about positive change in society.",
    media: { type: 'image', src: '/images/Dino.png' }
  },
  {
    title: "Blender Animating 3D",
    date: "June 2025",
    description: "A professional product visualization featuring three beverage bottles. This animation focuses on multi-camera switching and dynamic rotation to showcase the product from various angles within a clean, studio-lit environment.",
    media: { type: 'video', src: '/videos/3D-Animation.mp4' }
  }
];
