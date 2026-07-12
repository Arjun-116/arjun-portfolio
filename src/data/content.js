export const profile = {
  name: 'Arjun Suresh',
  roles: ['Python Developer', 'Machine Learning Enthusiast', 'Problem Solver'],
  tagline: 'Computer Science Engineering Student',
  email: 'arjunsuresh116@gmail.com',
  github: 'https://github.com/Arjun-116',
  linkedin: 'https://www.linkedin.com/in/arjun-suresh-4b9788348/',
  location: 'Kerala, India',
  resumeUrl: '/resume.pdf',
}

export const about = {
  paragraphs: [
    "I'm a fourth-year Computer Science Engineering student passionate about Machine Learning, Data Science, and building software that makes data useful. I enjoy working on projects that combine analytics with real-world applications, whether it's training predictive models, developing dashboards, or creating full-stack applications. I'm constantly learning new technologies and enjoy the challenge of turning ideas into practical, user-friendly solutions."
  ],
  highlights: [
    { label: 'Focus', value: 'Machine Learning & Data Science' },
    { label: 'Currently', value: '4th-year CSE student' },
    { label: 'Enjoys', value: 'Building practical, real-world apps' },
  ],
}

export const skills = {
  Languages: ['Python', 'Java', 'C', 'SQL'],
  Libraries: ['Pandas', 'NumPy', 'Scikit-learn'],
  Web: ['HTML', 'CSS', 'JavaScript'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Firebase'],
}

export const experience = [
  {
    org: 'Centre for Development of Telematics (C-DOT)',
    role: 'Intern',
    period: 'Internship',
    points: [
      'Worked on data analysis and software development tasks alongside mentors and fellow interns.',
      'Used Python, Pandas, NumPy, Scikit-learn, and Streamlit for real project work.',
      'Gained hands-on industry experience translating requirements into working data tools.',
    ],
    certificateUrl: 'https://drive.google.com/file/d/1gX5gxFUD5BfRZqd3s3bHruGxFBpax89D/view',
  },

  {
  org: 'Central Manufacturing Technology Institute (CMTI)',
  role: 'Machine Learning Intern',
  period: 'Internship',
  points: [
    'Worked on machine learning and data analysis projects using real-world datasets.',
    'Built predictive models and interactive applications using Python, Pandas, NumPy, Scikit-learn, and Streamlit.',
    'Applied data preprocessing, model evaluation, and visualization techniques to solve practical problems.',
  ],
  certificateUrl: 'https://drive.google.com/file/d/1gX5gxFUD5BfRZqd3s3bHruGxFBpax89D/view',
}
]



export const projects = [
  {
    title: 'Weather Prediction System',
    description:
      'A machine learning system that predicts next-day temperature from historical weather data — built with lag features, rolling averages, and seasonal encodings, and served through a live Streamlit app.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/Arjun-116/weather-forecasting-systemhttps://github.com/Arjun-116/Donor-near',
    demo: 'https://weather-prediction-system.streamlit.app/',
  },
  {
    title: 'DonorNear',
    description:
      'A location-based blood donor finder that helps people connect with nearby donors quickly through a simple, focused interface — built for moments where speed matters most.',
    tech: ['Firebase', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Arjun-116/Donor-near',
  },
]

export const achievements = [
  { title: 'C-DOT Internship', detail: 'Completed a hands-on internship in data analysis & software development.' },
  {title: 'CMTI Internship',detail: 'Completed a hands-on internship in manufacturing technology, gaining practical exposure to industrial processes and engineering workflows.',},
  { title: 'NSS Volunteer', detail: 'Contributed to community service initiatives through the National Service Scheme.' },
  { title: 'Active LeetCode Solver', detail: 'Regularly solving problems to strengthen data structures & algorithms.' },
]

export const certificates = [
  { title: 'C-DOT Internship Certificate', issuer: 'Centre for Development of Telematics', url: 'https://drive.google.com/file/d/1gX5gxFUD5BfRZqd3s3bHruGxFBpax89D/view' },
  { 
  title: 'CMTI Internship Certificate',
  issuer: 'Central Manufacturing Technology Institute (CMTI)',
  url: 'YOUR_GOOGLE_DRIVE_LINK_HERE',
},
  { title: 'Python (Basic)', issuer: 'HackerRank', url: 'https://drive.google.com/file/d/1XR8x0ChtO8QD1DIKEPwJ3wLj1H9IYRYH/view' },
]
