// All content is taken from Rajeshkumar_Gopalan.pdf (resume).
// To show a real photo in the hero, put an image in /public (e.g. profile.jpg)
// and set `photo: '/profile.jpg'`.

export const profile = {
  name: 'Rajeshkumar Gopalan',
  firstName: 'Rajeshkumar',
  initials: 'RG',
  role: 'Sr. Technical Lead',
  tagline: 'Mobile & Full Stack Developer (MERN)',
  location: 'Coimbatore, India',
  email: 'rktechappcode@gmail.com',
  phone: '+91 8072117912',
  linkedin: 'https://linkedin.com/in/rajeshkumargandroid',
  github: 'https://github.com/Rajeshkumar-G-FSD',
  photo: '/profile.jpg', // square portrait (About card)
  cutout: '/profile-cutout.png', // background-removed figure (hero)
  summary:
    'IT professional with 11 years of experience spanning Android development (9 years) and Full-Stack MERN. Strong expertise in Vue.js, RESTful APIs, scalable architectures and cloud technologies, including Azure (Certified).',
  about:
    'I bring 4.5+ years of proven team leadership experience, driving engineering best practices, code quality and end-to-end delivery of high-performance, user-centric applications. From healthcare and transit to food ordering and HR SaaS, I am adept at modern mobile architecture and committed to continuous learning and emerging technologies.',
}

export const stats = [
  { value: '11+', label: 'Years Experience' },
  { value: '9', label: 'Years in Android' },
  { value: '4.5+', label: 'Years Leading Teams' },
  { value: '6', label: 'Companies' },
]

export const features = [
  { icon: 'Smartphone', title: 'Native Android', text: 'Kotlin, Jetpack Compose and MVVM done right.' },
  { icon: 'Layers', title: 'Full Stack MERN', text: 'MongoDB, Express, React and Node end to end.' },
  { icon: 'Cloud', title: 'Cloud Ready', text: 'Microsoft Azure certified, scalable by design.' },
  { icon: 'Users', title: 'Team Leadership', text: '4.5+ years leading and mentoring engineers.' },
  { icon: 'ShieldCheck', title: 'Quality First', text: 'Best practices, clean code and reliable delivery.' },
]

export const services = [
  { icon: 'Smartphone', title: 'Android App Development', text: 'Native apps with Kotlin, Jetpack Compose, MVVM, Retrofit and Room DB.' },
  { icon: 'MonitorSmartphone', title: 'Full Stack Web Apps', text: 'MERN stack platforms with scalable REST APIs and secure data access.' },
  { icon: 'Code2', title: 'Frontend Engineering', text: 'Fast, polished interfaces with Vue.js, React and Tailwind CSS.' },
  { icon: 'Building2', title: 'SaaS & Multi-tenant', text: 'Multi-tenant architectures with per-org configuration and branding.' },
  { icon: 'Bluetooth', title: 'Ticketing & IoT', text: 'Bluetooth ticket validation, geofencing and real-time tracking.' },
]

export const skills = [
  'MERN Stack', 'Vue.js', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB',
  'Kotlin', 'Jetpack Compose', 'MVVM', 'Retrofit', 'Room DB', 'Tailwind CSS',
  'RESTful APIs', 'Microsoft Azure',
]

// theme drives the generated preview art on each card
export const projects = [
  {
    title: 'Niche HRMS',
    type: 'MERN',
    category: 'HRMS SaaS Platform',
    period: '01/2026 – 03/2026',
    theme: 'dashboard',
    text: 'A SaaS HRMS platform similar to Zoho HR for employee lifecycle, payroll, attendance and leave, built on a multi-tenant architecture with separate configurations, branding and secure data access.',
  },
  {
    title: 'Niche Tech Career',
    type: 'Web',
    category: 'EduTech Career Acceleration',
    period: '01/2026',
    theme: 'web',
    text: 'Web app for the Super 30 Code-to-Hire program: candidate onboarding, project tracking, AI-assisted learning and recruitment workflows, with guidance for US career pathways (F1, J1, O1, H1B).',
  },
  {
    title: 'BJCTA – MAX Transit',
    type: 'Mobile App',
    category: 'Smart Transit & Trip Planning',
    period: '08/2025 – 11/2025',
    theme: 'mobile',
    text: 'Mobility app for planning rides and buying tickets, validated via Bluetooth on boarding, with real-time tracking and route updates.',
  },
  {
    title: 'BJCTA – MAX Transit',
    type: 'MERN',
    category: 'Transit Booking Platform',
    period: '05/2025 – 11/2025',
    theme: 'dashboard',
    text: 'Transit ticket booking platform with real-time route tracking, Bluetooth ticket validation and scalable backend services.',
  },
  {
    title: 'Western Edge Tickets',
    type: 'Mobile App',
    category: 'Event Tickets, Parking & Trips',
    period: '05/2025 – 09/2025',
    theme: 'mobile',
    text: 'Digital tickets validated via Bluetooth, with event bookings, parking and real-time trip planning in one streamlined app.',
  },
  {
    title: 'Fakeeh University Hospital',
    type: 'MERN',
    category: 'Healthcare',
    period: '07/2021 – 08/2024',
    theme: 'web',
    text: 'Appointment booking, medical files, bilingual support, insurance tracking, secure lab/radiology access, slot-based doctor–patient scheduling and real-time communication.',
  },
  {
    title: 'Dr. Mohammad Alfagih Hospital',
    type: 'Mobile App',
    category: 'Patient Care & Health Management',
    period: '06/2021 – 08/2024',
    theme: 'mobile',
    text: 'Separate doctor and patient portals with video appointments, slot booking, lab and radiology reports, prescriptions, insurance, payments and centralized records.',
  },
  {
    title: 'California Pizza Kitchen',
    type: 'Mobile App',
    category: 'Order, Rewards & Dining',
    period: '06/2018 – 06/2020',
    theme: 'mobile',
    text: 'Browse the menu, order takeout or delivery, customize meals, pay in-app, earn and redeem rewards, and get geofenced notifications near a store.',
  },
  {
    title: 'Café Rewards & Mobile Ordering',
    type: 'Mobile App',
    category: 'Loyalty for Cafés',
    period: '01/2015 – 05/2018',
    theme: 'mobile',
    text: 'A white-label café rewards app for tracking loyalty, balances and offers, supporting over 200 merchants.',
  },
]

export const experience = [
  { role: 'Senior Software Engineer', company: 'Closurelook Digital Solutions Pvt. Ltd.', period: '05/2025 – 11/2025', location: 'Coimbatore, India' },
  { role: 'Senior Software Engineer', company: 'Fakeeh Technologies', period: '07/2021 – 09/2024', location: 'Trivandrum, India' },
  { role: 'Senior Engineer', company: 'Montbleu Technologies', period: '06/2020 – 05/2021', location: 'Coimbatore, India' },
  { role: 'Team Leader', company: 'Hoffensoft', period: '01/2015 – 06/2020', location: 'Coimbatore, India' },
  { role: 'Mobile App Developer', company: 'San Software', period: '01/2014 – 01/2015', location: 'Coimbatore, India' },
  { role: 'Software Engineer', company: 'Atom Systems', period: '05/2012 – 05/2013', location: 'Coimbatore, India' },
]

export const certificates = [
  { title: 'Full Stack Development (MERN)', issuer: 'FSD & AI Tools — Certified by Guvi' },
  { title: 'Microsoft Azure', issuer: 'Certified by Simplilearn' },
]

export const education = {
  degree: 'B.E. Computer Science & Engineering',
  school: 'Hindusthan College of Engineering & Technology',
  period: '06/2005 – 04/2009',
  location: 'Coimbatore, India',
}

export const languages = [
  { name: 'Tamil', level: 5 },
  { name: 'English', level: 4 },
  { name: 'Telugu', level: 2 },
  { name: 'Malayalam', level: 2 },
]
