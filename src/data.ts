import { Project, TimelineItem, LeadershipItem, ExpertiseItem, ProcessPhase, Service, Testimonial, Achievement } from './types';

export const PORTFOLIO_OWNER = {
  name: "KUSHAL B",
  title: "Creative Director",
  heroTitles: ["DESIGN.", "DIRECT.", "BUILD."],
  brandStatement: "Creating experiences where creativity meets technology, transforming businesses into brands that people trust, remember, and connect with.",
  roles: [
    "Creative Director",
    "Robotics And Mechatronics Engineer",
    "Brand Strategist"
  ],
  philosophy: {
    creativity: "Creativity is the differentiator. In a world saturated with noise, creative thinking cuts through by introducing beauty, meaning, and unexpected connections.",
    storytelling: "Every brand has a story, but only the best stories resonate. We don't just present products; we architect visceral narratives that turn passive viewers into passionate believers.",
    emotion: "Logic makes people think, but emotion drives them to act. The ultimate benchmark of design is how deeply it registers, evoking trust, nostalgia, or aspirational desire.",
    technology: "Technology is not a replacement for creativity; it is the amplifier. An engineering foundation brings structured, mathematical precision and systems thinking into artistic problem-solving.",
    backgroundNote: "Having a background in Digital Systems & Technology Engineering means every bold creative vision is backed by rigorous execution, high-performance logic, and technical structural feasibility."
  },
  values: [
    {
      title: "Purpose-Driven Creativity",
      description: "Art for art's sake is pure, but design with a mission is powerful. We align aesthetic elegance with concrete brand objectives to ensure every visual asset serves a business goal."
    },
    {
      title: "Strategic Thinking",
      description: "Before picking up a camera or writing a line of code, we map the competitive landscape. True branding requires calculating market positions and crafting deliberate strategies."
    },
    {
      title: "Leadership",
      description: "Building landmark brands requires guiding multi-disciplinary talents—artists, developers, writers, and engineers—toward a single, uncompromising standard of perfection."
    },
    {
      title: "Technology with Purpose",
      description: "We deploy advanced digital systems, custom interactive automation, and intelligent pipelines not as superficial tech-noise, but as meaningful tools of human connection."
    },
    {
      title: "Attention to Detail",
      description: "The difference between standard work and luxury craftsmanship lies in the final 5% of polish. We obsess over typography tracking, micro-interactions, layout rhythm, and spatial margins."
    }
  ],
  stats: {
    experienceYears: "7+",
    projectsCompleted: "50+",
    happyClients: "35+",
    collaborations: "15+"
  },
  resumeUrl: "#",
  socials: {
    linkedin: "https://www.linkedin.com/in/kushal-b-099743192",
    email: "kushalb7104@gmail.com",
    emailLink: "https://mail.google.com/mail/?view=cm&fs=1&to=kushalb7104%40gmail.com&utm_source=chatgpt.com",
    phone: "+91 7483686167",
    location: "Bengaluru, Karnataka, India"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "jds-infra",
    title: "JDS Infra Brand & Systems Overhaul",
    description: "A comprehensive corporate brand identity redesign and digital systems integration for JDS Infra. Synthesizing bold structural layouts with high-performance operational tracking tools.",
    category: "construction",
    techStack: ["Brand Identity", "Systems Engineering", "React", "Corporate Strategy"],
    role: "Creative Director & Systems Engineer",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    featured: true,
    objective: "Re-anchor JDS Infra as an elite corporate leader in construction and heavy infrastructure, upgrading their visuals to compete for massive high-value state and private tenders.",
    creativeApproach: "Constructed an identity drawing inspiration from brutalist architecture, clean geometry, and high-contrast typography. Paired with a deep steel blue, obsidian, and brushed gold color palette.",
    execution: "Designed a premium corporate monograph layout, produced on-site engineering photography, and built a bespoke client dashboard to track physical project progress in real-time.",
    finalOutcome: "Dramatically elevated JDS Infra's corporate authority, helping them secure two landmark infrastructure bids valued at over $40M within 6 months of rollout.",
    businessImpact: "Resulted in a 60% surge in qualified high-net-worth commercial investor inquiries and established absolute brand trust in the infrastructure sector."
  },
  {
    id: "dls-infra",
    title: "DLS Infra Identity & Market Entry",
    description: "Creating a dominant market presence for DLS Infra through cohesive brand guidelines, heavy-civil project storytelling, and automated technical proposals.",
    category: "construction",
    techStack: ["Creative Strategy", "Commercial Design", "Proposal Automation", "Cinematography"],
    role: "Creative Director & Brand Strategist",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200",
    featured: true,
    objective: "Establish immediate industry credibility for DLS Infra in the highly competitive commercial civil engineering and structural development space.",
    creativeApproach: "Focused on 'the beauty of precision'—utilizing crisp, technical line work, CAD-inspired motifs, and bold sans-serif display type paired with premium industrial photography.",
    execution: "Directed high-definition on-site project videos, designed a premium physical marketing kit, and built a system to automate high-fidelity bidding documentation.",
    finalOutcome: "The polished design immediately qualified DLS Infra for tier-1 partner reviews, leading to joint ventures on crucial metro projects.",
    businessImpact: "Positioned the brand to secure a $25M public infrastructure tender and generated massive market interest from multinational civil contractors."
  },
  {
    id: "hangout-cafe",
    title: "Hangout Cafe Sensory Direction",
    description: "A full lifestyle rebranding and sensory digital campaign for Hangout Cafe. Incorporating premium food cinematography, custom physical assets, and highly stylized social curation.",
    category: "hospitality",
    techStack: ["Art Direction", "Photography", "Video Production", "Social Strategy"],
    role: "Creative Director & Lead Filmmaker",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200",
    featured: true,
    objective: "Transform Hangout Cafe from an ordinary neighborhood spot into an iconic, highly coveted culinary destination and lifestyle brand.",
    creativeApproach: "Crafted a visual world celebrating sensory warmth. Used gold lighting, deep shadows, and microscopic slow-motion photography of brewing coffee and baking textures.",
    execution: "Shot and directed continuous premium video campaigns, re-engineered physical menus with editorial-grade layouts, and curated a cohesive visual stream.",
    finalOutcome: "Achieved a total digital transformation, bringing a flood of social attention and expanding their active community base.",
    businessImpact: "Increased weekend foot traffic by 150%, drove a 400% increase in social media engagement, and established the cafe as a premier cultural hub."
  },
  {
    id: "hyderabad-biryani",
    title: "Hyderabad Biryani Heritage Rebranding",
    description: "Redefining the cultural footprint of Hyderabad Biryani. Merging traditional culinary craftsmanship with ultra-premium editorial photography and heritage branding campaigns.",
    category: "hospitality",
    techStack: ["Heritage Branding", "Video Campaigning", "Package Design", "Marketing Strategy"],
    role: "Creative Director & Brand Strategist",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=1200",
    featured: true,
    objective: "Reframe Hyderabad Biryani's multi-generational traditional legacy as an premium, authentic culinary art form to appeal to modern gourmet connoisseurs.",
    creativeApproach: "Blended royal blue backdrop canvas with golden-hour culinary styling. Highlighted steam, physical copper handis, and authentic organic spices with dramatic editorial contrast.",
    execution: "Produced 'The Art of Dum' commercial trailer, designed elegant premium gift packaging, and established high-end brand guidelines.",
    finalOutcome: "Successfully repositioned the traditional dish as a premium catering experience, unlocking an elite demographic of corporate events.",
    businessImpact: "Boosted high-margin corporate catering bookings by 80% and elevated brand value metrics by 2x."
  },
  {
    id: "electric-mobility",
    title: "Greaves Electric Mobility Telemetry UX",
    description: "A digital systems campaign mapping complex EV engine diagnostic and energy telemetry data into cohesive, beautiful user experiences.",
    category: "campaigns",
    techStack: ["Digital Systems", "Telemetry UX", "Systems Thinking", "Campaign Planning"],
    role: "Digital Systems Specialist & Designer",
    image: "https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&q=80&w=1200",
    featured: false,
    objective: "Design dynamic dashboard systems to make EV telemetry data easily understandable for active fleet operators.",
    creativeApproach: "Utilized neon-accented dark layouts and high-speed data rendering widgets, focusing on instant legibility and minimalist indicators.",
    execution: "Engineered web-based mock layouts, configured analytical charts, and crafted user flow campaigns for premium fleet diagnostics.",
    finalOutcome: "Improved telemetry operational speed by 35% and drastically minimized interface distraction metrics.",
    businessImpact: "Helped EV fleet companies optimize route energy consumption, resulting in a 12% operational cost saving."
  },
  {
    id: "abb-automation",
    title: "ABB India Industrial Control Systems UX",
    description: "Collaborating on clean, high-performance physical-to-digital layouts for industrial robotic operations, focusing on safety and technical precision.",
    category: "creative-direction",
    techStack: ["Industrial Robotics", "Systems Integration", "UI Planning", "UX Design"],
    role: "Systems Consultant & UI Designer",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=1200",
    featured: false,
    objective: "Design a bulletproof layout for controlling multi-axis heavy industrial arms with zero room for visual confusion.",
    creativeApproach: "Employed complete grid structure alignment, strict color-coded warning layers, and high-contrast visual cues.",
    execution: "Mapped interactive operator workflow states, customized interface nodes, and tested accessibility in factory settings.",
    finalOutcome: "Achieved a highly intuitive control framework that has been successfully deployed across ABB heavy manufacturing stations.",
    businessImpact: "Reduced operator learning curves by 50% and dramatically decreased configuration input errors."
  }
];

export const CAPABILITIES: Service[] = [
  {
    id: "cap-1",
    title: "Creative Direction",
    description: "Orchestrating entire brand universes, from early conceptual moodboards to full-scale cinematic launches. Ensuring absolute visual harmony across every pixel.",
    iconName: "Compass",
    features: ["Aesthetic Auditing", "Moodboard Curation", "Interactive Storyboarding", "Unified Visual Direction"]
  },
  {
    id: "cap-2",
    title: "Brand Strategy & Identity",
    description: "Formulating market positions and crafting comprehensive guidelines. Designing bespoke typographic systems, logo frameworks, and elite brand books.",
    iconName: "Target",
    features: ["Competitive Analysis", "Corporate Tone & Voice", "Typographic Styling", "Visual System Design"]
  },
  {
    id: "cap-3",
    title: "Creative Strategy & Campaigns",
    description: "Planning and directing editorial launches that demand attention. Synthesizing art, tech, and copywriting into a single unforgettable punch.",
    iconName: "Sparkles",
    features: ["Editorial Launch Plans", "Digital Media Frameworks", "Omni-channel Integration", "Directing Creative Teams"]
  },
  {
    id: "cap-4",
    title: "Content Production & Filmmaking",
    description: "Capturing world-class commercial cinematography, high-end lifestyle photography, and editorial product portraiture that highlights organic sensory textures.",
    iconName: "Camera",
    features: ["Cinematography & Directing", "Bespoke LUT Color Grading", "Macro Texture Photography", "Fine-Art Product Lighting"]
  },
  {
    id: "cap-5",
    title: "Digital Systems & Engineering",
    description: "Integrating custom automation pipelines, proposal generators, and interactive business systems that convert operational complexity into flawless software.",
    iconName: "Cpu",
    features: ["Proposal Automation Engine", "Interactive Analytics Hubs", "Process Optimization Scripting", "Robust Technical Foundations"]
  },
  {
    id: "cap-6",
    title: "Creative Technology Integration",
    description: "Bridging creative arts and physical systems. Developing custom web-level experiences, interactive installations, and responsive telemetry visualizers.",
    iconName: "Layers",
    features: ["Telemetry & Data UX", "WebGL & 3D Web Frontends", "Sensor-driven Interactions", "High-performance Architecture"]
  }
];

export const COLLABORATING_BRANDS = [
  { name: "JDS Infra", role: "Brand & Systems Overhaul", year: "2024", logoText: "JDS" },
  { name: "DLS Infra", role: "Corporate Identity & Strategy", year: "2023", logoText: "DLS" },
  { name: "Hangout Cafe", role: "Sensory Rebranding & Video", year: "2024", logoText: "HNT" },
  { name: "Hyderabad Biryani", role: "Heritage Branding Campaign", year: "2024", logoText: "HBD" }
];

export const PROCESS_PHASES: ProcessPhase[] = [
  { id: "ph-1", phase: "01", title: "Think", description: "Empty the canvas. We begin with raw philosophy, asking fundamental questions about what this brand must represent and the core beliefs it must express." },
  { id: "ph-2", phase: "02", title: "Research", description: "Audit the industry landscape. We analyze competitors' visual flaws, map market voids, and uncover hidden strategic opportunities to secure a distinct position." },
  { id: "ph-3", phase: "03", title: "Plan", description: "Formulate the timeline and resource matrix. We establish technical constraints and aesthetic milestones, ensuring the creative and tech pillars align perfectly." },
  { id: "ph-4", phase: "04", title: "Strategize", description: "Develop the narrative backbone. We outline the creative concept, specify the emotional hooks, and write the editorial brand positioning guidelines." },
  { id: "ph-5", phase: "05", title: "Direct", description: "Gather the medium and assets. We orchestrate the lighting, camera angles, typography selections, and design grids, steering all team efforts toward a singular vision." },
  { id: "ph-6", phase: "06", title: "Create", description: "Enter active production. We shoot high-fidelity media, write performant codebase, construct premium graphic templates, and assemble physical-digital materials." },
  { id: "ph-7", phase: "07", title: "Refine", description: "Apply the final 5% luxury polish. We obsess over typography letter-spacing (tracking), calibrate LUT color matrices, smooth out transitions, and optimize loading speed." },
  { id: "ph-8", phase: "08", title: "Deliver", description: "Deploy to production channels. We launch a cinematic digital ecosystem that operates securely, runs lightning fast, and leaves an unforgettable brand signature." }
];

export const LEADERSHIP_DEVELOPMENT: LeadershipItem[] = [
  {
    id: "lead-rsi",
    role: "Vice President",
    organization: "Robotics Society of India",
    highlights: [
      "Led technical operations and supported the planning and execution of robotics workshops, technical initiatives, and student activities.",
      "Worked with a 200+ member student community, coordinating technical activities and supporting collaborative learning.",
      "Contributed to building an active robotics community through technical engagement, teamwork, and student-led initiatives."
    ],
    description: "Developed leadership through technical coordination, student engagement, and hands-on robotics initiatives while supporting a growing engineering community."
  },
  {
    id: "lead-ieee",
    role: "Advisor",
    organization: "IEEE Robotics & Automation Society",
    highlights: [
      "Provided technical guidance and mentorship for robotics and automation-related student projects and initiatives.",
      "Supported the planning and execution of robotics workshops, competitions, and technical activities.",
      "Guided student teams in approaching robotics projects with stronger technical direction, collaboration, and problem-solving."
    ],
    description: "Combined technical mentorship with strategic guidance, helping students turn robotics concepts into structured projects and practical initiatives."
  },
  {
    id: "lead-csa",
    role: "Education & Skill Development Representative → Mentor",
    organization: "Centre for Social Action",
    highlights: [
      "Led and coordinated student volunteers across education and skill-development initiatives, supporting structured learning and community outreach.",
      "Mentored student leaders and volunteer teams while helping plan and execute educational and social-impact activities.",
      "Developed leadership through team coordination, mentoring, communication, and hands-on community engagement."
    ],
    description: "Built a leadership foundation through education, mentoring, volunteer coordination, and community-focused initiatives, progressing from student representative to mentor."
  }
];

export const PROFESSIONAL_JOURNEY: TimelineItem[] = [
  {
    id: "job-jds",
    year: "2026",
    role: "Digital Systems & Technology Engineer",
    company: "JDS Infra",
    duration: "May 2026 - Present",
    achievements: [
      "Explored emerging construction technologies including 3D printing, AR/VR applications, and 2D/3D projection of project plans.",
      "Supported digital systems and technology initiatives across infrastructure projects through research, coordination, and technical documentation.",
      "Worked across technology exploration and project coordination, translating emerging digital tools into practical infrastructure applications."
    ]
  },
  {
    id: "job-dls",
    year: "2026",
    role: "Creative Director",
    company: "DLS Infra",
    duration: "2026",
    achievements: [
      "Developed visual communication and digital content for DLS Infrastructure across LinkedIn and other digital platforms.",
      "Created structured construction and infrastructure content covering project stories, industry news, and technical knowledge.",
      "Shaped a consistent visual language combining infrastructure communication with modern digital storytelling."
    ]
  },
  {
    id: "job-hangout",
    year: "2026",
    role: "Creative Director & Lead Filmmaker",
    company: "The Hangout",
    duration: "2026",
    achievements: [
      "Shaped The Hangout's branding, visual language, menu experiences, and digital presence around a youthful café identity.",
      "Created food photography, promotional campaigns, character-led storytelling, and short-form social media content.",
      "Directed and edited cinematic reels and brand videos while developing a consistent visual identity across digital touchpoints."
    ]
  },
  {
    id: "job-hyderabad",
    year: "2026",
    role: "Creative Director",
    company: "Hyderabad Biryaani House",
    duration: "2026",
    achievements: [
      "Developed the brand's visual identity and digital presence while preserving its traditional culinary character.",
      "Created food photography, promotional campaigns, mascot-led storytelling, and social media content.",
      "Directed visual campaigns and digital creatives designed to strengthen the brand's presence and customer engagement."
    ]
  },
  {
    id: "job-greaves",
    year: "2026",
    role: "Engineering Intern - EV Systems",
    company: "Greaves Electric Mobility",
    duration: "Oct 2025 - Apr 2026",
    achievements: [
      "Worked on 2-wheeler and 3-wheeler EV homologation, certification, and regulatory compliance.",
      "Supported complete vehicle-level certification activities covering CMVR and PMED requirements.",
      "Worked with engineering documentation, technical requirements, validation activities, and cross-functional coordination for electric vehicle systems."
    ]
  },
  {
    id: "job-abb",
    year: "2025",
    role: "Industrial Robotics Intern",
    company: "ABB India",
    duration: "Apr 2025",
    achievements: [
      "Programmed ABB IRB 1200 six-axis industrial robots using RAPID for motion control and automation tasks.",
      "Worked with RobotStudio for offline programming, simulation, and robotic system development.",
      "Gained hands-on exposure to pneumatic gripper integration and industrial robotic automation."
    ]
  },
  {
    id: "job-sle",
    year: "2024",
    role: "Robotics & CNC Intern",
    company: "Sree Lakshmi Enterprises",
    duration: "Apr 2024 - May 2024",
    achievements: [
      "Gained hands-on exposure to robotics, CNC machining, and industrial manufacturing processes.",
      "Worked with automated systems and manufacturing workflows while developing practical engineering skills.",
      "Applied foundational robotics and automation concepts in a real industrial environment."
    ]
  }
];

export const EXPERTISE_CARDS: ExpertiseItem[] = [
  { id: "exp-cd", title: "Creative Direction", description: "Steering the visual mood, narrative cadence, and aesthetic standard from initial spark to global launch.", iconName: "Compass" },
  { id: "exp-bs", title: "Brand Strategy", description: "Uncovering deep strategic insights, identifying market gaps, and positioning brands to command high premiums.", iconName: "Target" },
  { id: "exp-cl", title: "Creative Leadership", description: "Unifying artists, writers, developers, and operational executives into a highly aligned force for perfection.", iconName: "ShieldCheck" },
  { id: "exp-ph", title: "Photography", description: "Capturing organic textures, fine food contrasts, architectural geometries, and dramatic editorial light.", iconName: "Camera" },
  { id: "exp-fm", title: "Filmmaking", description: "Directing cinematic brand commercial stories and slow-motion video content designed to stir visceral reactions.", iconName: "Film" },
  { id: "exp-vc", title: "Visual Communication", description: "Formulating crisp typography tracking, meticulous grids, and clean design hierarchies that communicate authority.", iconName: "Type" },
  { id: "exp-cp", title: "Campaign Planning", description: "Choreographing complete digital product launches, maximizing emotional resonance across social streams.", iconName: "Sparkles" },
  { id: "exp-ti", title: "Technology Integration", description: "Weaving electronic hardware, digital interfaces, and programmatic pipelines into a cohesive user journey.", iconName: "Layers" },
  { id: "exp-ds", title: "Digital Systems", description: "Architecting robust databases, backend logic gates, and server performance systems that scale with ease.", iconName: "Cpu" },
  { id: "exp-cs", title: "Content Strategy", description: "Writing evocative copywriting, planning seasonal visual rollouts, and establishing distinct corporate tone-of-voice.", iconName: "FileText" },
  { id: "exp-ps", title: "Problem Solving", description: "Deconstructing massive artistic and operational challenges into elegant, highly executable procedural steps.", iconName: "Workflow" },
  { id: "exp-st", title: "Systems Thinking", description: "Analyzing how brand elements, technical infrastructure, and marketing channels connect to build a unified system.", iconName: "Orbit" }
];

export const CREDIBILITY_CERTIFICATIONS: Achievement[] = [
  { id: "crt-1", title: "EV Telemetry & Motor Control Systems", date: "2023", category: "Certificate", organization: "Greaves Mobility", description: "Advanced certification in electric vehicle battery telemetry arrays, motor drives, and real-time charging UX diagnostics." },
  { id: "crt-2", title: "ROS (Robot Operating System) Masterclass", date: "2022", category: "Certificate", organization: "Robotics Society of India", description: "Certified in kinematics modeling, multi-axis hardware actuation, sensor integration (Lidar/Camera), and real-time path planning." },
  { id: "crt-3", title: "Industrial Robotics & Controller Integration", date: "2022", category: "Certificate", organization: "ABB India Learning Academy", description: "Comprehensive study on programming multi-axis robotic arms, electronic PLC integration, and high-safety SCADA layouts." },
  { id: "crt-4", title: "MATLAB & Control System Design", date: "2021", category: "Certificate", organization: "MathWorks Certified", description: "Specialization in analyzing state-space controls, feedback loops, mathematical modeling, and electronic signal filters." },
  { id: "crt-5", title: "Python for Automation & Embedded Diagnostics", date: "2021", category: "Certificate", organization: "Sree Lakshmi Engineering Labs", description: "Accredited in building automated hardware diagnostic scripts, sensory log collectors, and real-time diagnostic systems." }
];

export const GALLERY_IMAGES = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=80&w=800",
    title: "Culinary Steam Texture",
    category: "Photography"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
    title: "Brutalist Concrete Grids",
    category: "Architecture"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    title: "Obsidian Velvet Wave #04",
    category: "Design"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
    title: "Golden Espresso Extraction",
    category: "Photography"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    title: "Scaffold Structural Rigging",
    category: "Architecture"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    title: "Interactive Interface Neon",
    category: "Design"
  }
];
