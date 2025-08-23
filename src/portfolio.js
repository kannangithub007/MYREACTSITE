const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://rjshkhr.github.io/cleanfolio',
  title: 'PORTFOLIO',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'KANNAN ',
  role: 'PORTFOLIO WITH REACT JS',
  description:
    '--- A Creator who loves turning ideas into meaninful solutions-Blending technology-Always exploring new ways to make a difference',
  resume:
    'https://drive.google.com/file/d/1rmbu-6-qWReN8dxJTQZnxOWQUAAVhVmf/view?usp=drive_link',
  social: {
    linkedin: 'https://www.linkedin.com/in/kannan-s-41481a25b',
    github: 'https://github.com/kannangithub007',
  },
}

const projects = [
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: 'ANDROID DEVELOPMENT',
    description:
      'A straightforward Android app that showcases my website within the app, focusing on smooth user experience and data saving. This project helped me learn how to design interfaces, manage data locally, and connect the app with online content.',
    stack: ['DATA SHARING', 'API CALLING', 'XML/JAVA'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'OPEN CV - VR MOUSE',
    description:
      'Amet asperiores et impedit aliquam consectetur? Voluptates sed a nulla ipsa officia et esse aliquam',
    stack: ['MEDIAPIPE', 'PYTHON', 'OPEN CV'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'NOTE SAVER',
    description:
      'Notes saving web Application Using Stacks Like SERVLET , JSP , JDBC , JAVA Beans which can save and allot notes to user with their id on the admin portal , basically with the advanced voice search for note tags.',
    stack: ['JSP', 'JDBC', 'JAVA BEANS', 'My SQL', 'SERVLET'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'HR PORTAL',
    description:
      'Commonized usage portal for company HR , MANAGERS , CEO , CFO , EMPLOYEES with different login credentials and pages.',
    stack: ['JSP', 'JDBC', 'JAVA BEANS', 'My SQL', 'SERVLET'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'DIGITAL CRYPTO WALLET FOR ETH TRANSACTIONS',
    description:
      'This project is a fully functional cryptocurrency wallet . It serves as both a practical tool for managing Ethereum transactions and a comprehensive portfolio piece showcasing modern web development skills.',
    stack: ['EXPRESS.JS', 'ETHER.JS', 'MANGO DB', 'SOLIDITY', 'ALCHEMY'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'Handwritten Digit Recognition using MNIST and TensorFlow',
    description:
      ' A trained a simple neural network using TensorFlow on the MNIST dataset to recognize handwritten digits.',
    stack: ['TENSORFLOW', 'NUMPY', 'PANDAS', 'MATPLOTLIB', 'PYTHON'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  'HTML/CSS',
  'NODE.JS',
  'JavaScript',
  'BLOCKCHAIN',
  'React',
  'SOLIDITY',
  'UI/UX',
  'JAVA FULL STACK',
  'Git',
  'PYTHON',
  'ANDROID DEV',
  'OPEN CV',
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'kannansundar0001@gmail.com',
}

export { header, about, projects, skills, contact }
