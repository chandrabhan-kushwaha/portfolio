import profilePic from './assets/portfoliopic.jpeg';
import project1 from './assets/project1.jpg';
import project2 from './assets/project2.jpg';
import project3 from './assets/project3.jpg';
import project4 from './assets/project4.jpg';
import project5 from './assets/project5.jpg';
import project6 from './assets/project6.jpg';

export const portfolioData = {
    // Navigation details
    navbar: {
        brandFirst: "C",
        brandSecond: "K",
        brandFirstColor: "text-white",
        brandSecondColor: "text-primary"
    },

    // Hero Section details
    hero: {
        titleLine1: "CRAFTING",
        titleLine2: "DIGITAL",
        titleLine3: "EXPERIENCES",
        titleLine2Italic: true,
        subtitle: "Full-stack developer specializing in interactive interfaces and high-performance web applications.",
        cards: [
            { id: '01', title: 'Landing Page Development', desc: 'Designing and developing high-converting landing pages that are fast, responsive, and optimized to capture leads and drive user engagement.', delay: 0 },
            { id: '02', title: 'Website Development', desc: 'Building responsive, scalable, and high-performance websites using modern web technologies to deliver seamless user experiences across all devices.', delay: 0.2, yOffset: 40 },
            { id: '03', title: 'Website Redesigning, Optimization & Maintenance', desc: 'Enhancing website performance, security, and user experience through regular updates, speed optimization, and ongoing maintenance to ensure long-term reliability and success.', delay: 0.4 }
        ]
    },

    // About Section details
    about: {
        name: "Chandrabhan",
        profileImage: profilePic,
        yearsExperience: "1.5+",
        headingPrefix: "I BRIDGE THE GAP BETWEEN ",
        headingHighlight: "CONCEPT",
        headingSuffix: " AND CODE.",
        description: "Passionate about building software that doesn't just work, but feels like an extension of the user. I specialize in React, Node.js, and Express.js, blending technical precision with artistic flair.",
        highlights: [
            { title: "FULL STACK DEVELOPER", desc: "I build end-to-end web applications using modern technologies." },
            { title: "Problem Solver", desc: "I solve complex problems with simple and efficient solutions." },
            { title: "Self Learner", desc: "I continuously learn and adapt to new technologies and modern development practices." },
            { title: "Growth Mindset", desc: "I constantly seek opportunities to learn, improve, and grow as a developer." },
        ]
    },

    // Skills Section
    skills: [
        { name: 'Languages', items: ['JavaScript', 'Java', 'C', 'C++', 'Python'] },
        { name: 'Frontend', items: ['HTML', 'CSS', 'Bootstrap', 'React', 'Tailwind CSS'] },
        { name: 'Backend', items: ['Node.js', 'Express', 'REST API`s', 'Firebase'] },
        { name: 'Database', items: ['Postgres', 'MySQL', 'MongoDB', 'Supabase'] },
        { name: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Netlify', 'Railway', 'Vercel'] },
        { name: 'Other', items: ['Artificial Intelligence', 'Machine Learning', 'Automation', 'n8n',] }
    ],

    // Projects Section
    projects: [
        { title: 'Commuvies', desc: 'A social networking platform for movie lovers to discuss and Track Bollywood, regional cinema, and global films', tech: ['React', 'Tailwind CSS', 'Node.js', 'MYSQL', 'MongoDB', 'IMDB API`s'], img: project1, link: '' },
        { title: 'Chakravyuh', desc: 'An interactive quiz game with score tracking and multiple categories.', tech: ['React', 'Tailwind CSS', 'Node.js', 'MYSQL', 'Supabase'], img: project2, link: 'https://chakravyuh-2-0-six.vercel.app/#/waiting' },
        { title: 'Currency Converter', desc: 'A web application that converts currencies using real-time exchange rate APIs.', tech: ['JavaScript', 'API Integration'], img: project3, link: 'https://currencycoverter-sigma-coder-chandu.netlify.app/' },
        { title: 'Civic Issue Reporting System', desc: 'A web platform where citizens can report civic problems like potholes, garbage, or streetlight failures and track their resolution.', tech: ['Node.js', 'React', 'Tailwind', 'leatleaf.js', 'JavaScript', 'API Integration'], img: project4, link: '' },
        { title: 'Restaurant Landing Page Demo', desc: 'A modern restaurant website showcasing menu, services, and online reservations with a responsive design.', tech: ['HTML', 'CSS', 'JavaScript'], img: project5, link: 'https://elaborate-frangipane-fc5828.netlify.app/' },
        { title: 'Doctor Portfolio Demo', desc: 'A professional portfolio website for doctors to present their profile, services, and patient information.', tech: ['HTML', 'CSS', 'JavaScript'], img: project6, link: 'https://peaceful-brioche-a91d5e.netlify.app/' }
    ],

    // Experience Section
    experiences: [
        { period: '2026 — PRESENT', role: 'Web Developer @ Freelance', desc: 'Designing and developing responsive websites and high-converting landing pages for clients while focusing on performance, clean code, and modern user experiences. Delivering custom web solutions, optimizing website performance, and ensuring cross-device compatibility and reliability.', dim: false },
        { period: '2025 — PRESENT', role: 'Technical Executive @ ACM ,Techno Club', desc: 'Developing and managing event websites for university programs while maintaining and updating the club’s official website. Assisting the technical team in implementing web solutions, troubleshooting issues, and supporting the development of digital platforms for club activities.', dim: true },
        { period: '2024 — 2025', role: 'Independent Projects', desc: 'Developing responsive and high-performance web applications using modern technologies while focusing on clean code, scalable architecture, and seamless user experiences across all devices.', dim: true }
    ],

    // Footer / Contact details
    contact: {
        email: "chandrabhankushwaha311@gmail.com",
        linkedin: "https://www.linkedin.com/in/chandrabhan-kushwaha-3a7987322",
        github: "https://github.com/chandrabhan-kushwaha",
        copyrightYear: new Date().getFullYear(),
        studioName: "ck"
    }
};
