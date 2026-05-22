const bcrypt = require('bcryptjs');

let mockProjects = [
  {
    _id: "p1",
    title: "SafeLink.AI",
    description: "An AI-inspired scam and malicious link detection web tool. Detects suspicious URLs, phishing attempts, and improves web safety via deep heuristic analysis and API integration.",
    tags: ["HTML5", "CSS3", "JavaScript", "API Integration", "AI Detection"],
    githubLink: "https://github.com/krkts",
    liveLink: "https://safelink-ai.vercel.app",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=600",
    category: "AI & Security",
    order: 1
  },
  {
    _id: "p2",
    title: "Food Ordering Application",
    description: "A comprehensive full-stack MERN food ordering platform developed during internship at Web Stack Academy. Features complete dynamic menu management, cart system, user authentication, and responsive visual layout.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "Tailwind CSS"],
    githubLink: "https://github.com/krkts",
    liveLink: "https://wsa-foodapp.vercel.app",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600",
    category: "Full Stack",
    order: 2
  },
  {
    _id: "p3",
    title: "Order Management System",
    description: "A React-based dynamic administrative application for handling, updating, and filtering high volumes of customer order records with optimized performance and clean responsive UI dashboard.",
    tags: ["React.js", "Context API", "Tailwind CSS", "CSS Grid", "Responsive Design"],
    githubLink: "https://github.com/krkts",
    liveLink: "https://orders-manage.vercel.app",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600",
    category: "React Apps",
    order: 3
  },
  {
    _id: "p4",
    title: "Rock Paper Scissors Game",
    description: "An interactive and engaging browser-based game using rich JavaScript logical calculations, smooth animations, persistent win/loss scoreboards, and delightful sound effects.",
    tags: ["HTML5", "CSS3", "Vanilla JavaScript", "Local Storage", "Animations"],
    githubLink: "https://github.com/krkts",
    liveLink: "https://krkts.github.io/rock-paper-scissors",
    image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=600",
    category: "Vanilla JS",
    order: 4
  },
  {
    _id: "p5",
    title: "Calculator Application",
    description: "A sleek, neumorphic and responsive calculator application supporting full mathematical operator precedence, clean visual states, and complete touchscreen support.",
    tags: ["HTML5", "CSS3", "JavaScript", "Neumorphism", "Responsive UI"],
    githubLink: "https://github.com/krkts",
    liveLink: "https://krkts.github.io/calculator",
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=600",
    category: "Vanilla JS",
    order: 5
  }
];

let mockSkills = [
  // Programming
  { _id: "s1", name: "C", category: "Programming", proficiency: 85 },
  { _id: "s2", name: "Python", category: "Programming", proficiency: 90 },
  { _id: "s3", name: "Java", category: "Programming", proficiency: 80 },
  { _id: "s4", name: "JavaScript", category: "Programming", proficiency: 92 },
  
  // Frontend
  { _id: "s5", name: "HTML", category: "Frontend", proficiency: 95 },
  { _id: "s6", name: "CSS", category: "Frontend", proficiency: 90 },
  { _id: "s7", name: "React.js", category: "Frontend", proficiency: 88 },
  { _id: "s8", name: "Responsive Design", category: "Frontend", proficiency: 93 },
  
  // Backend
  { _id: "s9", name: "Node.js", category: "Backend", proficiency: 85 },
  { _id: "s10", name: "Express.js", category: "Backend", proficiency: 85 },
  
  // Databases
  { _id: "s11", name: "MongoDB", category: "Databases", proficiency: 88 },
  { _id: "s12", name: "MySQL", category: "Databases", proficiency: 80 },
  
  // Tools
  { _id: "s13", name: "VS Code", category: "Tools", proficiency: 95 },
  { _id: "s14", name: "GitHub", category: "Tools", proficiency: 90 },
  
  // Core Strengths
  { _id: "s15", name: "Data Structures & Algorithms", category: "Core Strengths", proficiency: 90 },
  { _id: "s16", name: "Problem Solving", category: "Core Strengths", proficiency: 92 },
  { _id: "s17", name: "API Integration", category: "Core Strengths", proficiency: 87 },
  { _id: "s18", name: "Responsive UI Development", category: "Core Strengths", proficiency: 95 }
];

let mockMessages = [
  {
    _id: "m1",
    name: "John Doe (Recruiter)",
    email: "john.doe@techcorp.com",
    subject: "Full-stack Developer Internship Opportunity",
    message: "Hi Ravi! I saw your portfolio and was highly impressed by your B.Tech scores, 3★ CodeChef rating, and full-stack projects. Let's schedule a call next week to discuss potential roles at TechCorp.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 2) // 2 days ago
  }
];

let mockAdmin = {
  username: "admin",
  passwordHash: ""
};

// Set password hash
bcrypt.hash("admin123", 10).then(hash => {
  mockAdmin.passwordHash = hash;
});

module.exports = {
  getProjects: () => mockProjects,
  addProject: (p) => {
    const newProj = { _id: "p_" + Date.now(), ...p };
    mockProjects.push(newProj);
    return newProj;
  },
  updateProject: (id, p) => {
    const index = mockProjects.findIndex(item => item._id === id);
    if (index !== -1) {
      mockProjects[index] = { ...mockProjects[index], ...p };
      return mockProjects[index];
    }
    return null;
  },
  deleteProject: (id) => {
    const initialLen = mockProjects.length;
    mockProjects = mockProjects.filter(item => item._id !== id);
    return mockProjects.length < initialLen;
  },

  getSkills: () => mockSkills,
  addSkill: (s) => {
    const newSkill = { _id: "s_" + Date.now(), ...s };
    mockSkills.push(newSkill);
    return newSkill;
  },
  updateSkill: (id, s) => {
    const index = mockSkills.findIndex(item => item._id === id);
    if (index !== -1) {
      mockSkills[index] = { ...mockSkills[index], ...s };
      return mockSkills[index];
    }
    return null;
  },
  deleteSkill: (id) => {
    const initialLen = mockSkills.length;
    mockSkills = mockSkills.filter(item => item._id !== id);
    return mockSkills.length < initialLen;
  },

  getMessages: () => mockMessages,
  addMessage: (m) => {
    const newMsg = { _id: "m_" + Date.now(), createdAt: new Date(), ...m };
    mockMessages.push(newMsg);
    return newMsg;
  },
  deleteMessage: (id) => {
    const initialLen = mockMessages.length;
    mockMessages = mockMessages.filter(item => item._id !== id);
    return mockMessages.length < initialLen;
  },

  getAdmin: () => mockAdmin
};
