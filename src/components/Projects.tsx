import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles, Layers, Upload, Film, Image as ImageIcon, Play, Plus, Trash2 } from 'lucide-react';
import jdsCoverImg from '../assets/images/regenerated_image_1784718387742.jpg';
import dlsCoverImg from '../assets/images/regenerated_image_1784801711234.png';
import hangoutCoverImg from '../assets/images/regenerated_image_1784801845263.png';
import hbhCoverImg from '../assets/images/regenerated_image_1784801987955.png';
import christUnivCoverImg from '../assets/images/regenerated_image_1784802296304.jpg';
import greavesCoverImg from '../assets/images/regenerated_image_1784802692978.webp';

interface SlideData {
  title: string;
  description: string;
  tags?: string[];
  deliverables?: string[];
  phase?: string;
}

interface LocalProject {
  id: string;
  client: string;
  title: string;
  summary: string;
  categoryLabel: string;
  role: string;
  description: string;
  images: string[];
  services?: string[];
  tools?: string[];
  year?: string;
  slides?: SlideData[];
}

const CREATIVE_PROJECTS: LocalProject[] = [
  {
    id: "jds-infra",
    client: "JDS Infra",
    title: "JDS Infra",
    summary: "Building a premium construction brand through strategy and visual identity.",
    categoryLabel: "Brand Identity",
    role: "Creative Director",
    description: "Developed the brand identity, visual communication system, and digital marketing assets for a premium construction company.",
    year: "2024",
    services: ["Brand Identity", "Brand Strategy", "Digital Touchpoints", "Creative Direction"],
    tools: ["Photoshop", "Illustrator", "Figma", "InDesign", "DaVinci Resolve"],
    images: [
      jdsCoverImg,
  "/JDS Media /JDS Final Mascot.png",
  "/JDS Media /JDS_AI_Video_Intro_1_compressed.mp4",
  "/JDS Media /Uttarhalli_building_under_30MB.mp4",
  "/JDS Media /behind_every_dream_home_under_30MB.mp4",
  "/JDS Media /JDS Story.png",
  "/JDS Media /JDS News.png",
  "/JDS Media /JDS Fact.png",
  "/JDS Media /JDS Project.png",
  
    ],
slides: [
  {
    title: "BUILDING A PREMIUM INFRASTRUCTURE BRAND",
    description:
      "Shaped JDS Infra’s visual identity and digital presence to position the company as a premium player in the construction and infrastructure space — combining brand strategy, visual storytelling, and content direction to build a stronger, more commanding presence."
  },
  {
    title: "CHARACTER-LED BRAND STORYTELLING",
    description:
      "Designed and developed JDS Infra’s signature mascot to give the brand a distinct personality, creating a versatile visual character that drives digital content, social storytelling, and brand communication."
  },
  {
    title: "EDUCATING THROUGH VISUAL STORYTELLING",
    description:
      "Directed a series of AI-driven videos using the JDS Infra mascot to simplify construction concepts through character-led storytelling, making technical knowledge more engaging and accessible across digital platforms."
  },
  {
    title: "FROM STILL IMAGES TO MOTION",
    description:
      "Transformed company-provided photographs into a realistic, drone-style visual sequence, creating a cinematic sense of movement and scale without original video footage."
  },
  {
    title: "FROM SITE FOOTAGE TO SOCIAL STORIES",
    description:
      "Transformed on-site construction footage into trend-driven reels, combining storytelling, pacing, and visual editing to make project progress more engaging for social media audiences."
  },
  {
    title: "BUILDING A WEEKLY CONTENT SERIES",
    description:
      "Created and directed a weekly LinkedIn series that transforms construction concepts into engaging visual stories — making technical knowledge easier to understand while building a consistent voice for JDS Infra."
  },
  {
    title: "TURNING INDUSTRY NEWS INTO BRAND STORIES",
    description:
      "Developed a weekly LinkedIn news series covering construction and infrastructure developments, turning timely industry updates into branded visual stories that keep JDS Infra informed, relevant, and connected to its audience."
  },
  {
    title: "MAKING CONSTRUCTION KNOWLEDGE CLICK",
    description:
      "Created a weekly “Did You Know?” series that turns construction and civil engineering facts into simple, engaging visual stories designed to educate and spark curiosity on LinkedIn."
  },
  {
    title: "MAKING EVERY PROJECT WORTH SHOWCASING",
    description:
      "Built a structured visual format for showcasing completed projects and major milestones, turning project photography and key details into branded stories designed to give every achievement a stronger digital presence."
  }

],
  },
  {
    id: "dls-infra",
    client: "DLS Infra",
    title: "DLS Infra",
    summary: "Developing a bold visual identity and digital communication system.",
    categoryLabel: "Brand Identity",
    role: "Creative Director",
    description: "Developing a bold visual identity and digital communication system.",
    year: "2023 - 2024",
    services: ["Industrial Branding", "Corporate Proposals", "Large-Format Print"],
    tools: ["Illustrator", "Photoshop", "Figma", "InDesign"],
    images: [
      dlsCoverImg,
      "public/DLS_Intro_Post.png",
      "/JDS Media /DLS_News.png",
      "public/DLS_Fact.png",
      "public/DLS_Story.png",
      "public/JDS Media /Dls Intro.mp4",
      "/JDS Media /23_Theme_under_30MB.mp4"
    ],
    slides: [
      {
        title: "POSITIONING DLS INFRA FOR THE DIGITAL ERA",
        description: "Shaped DLS Infrastructure visual identity and digital presence through strategic branding, visual storytelling, and content direction — creating a stronger, more distinctive presence in the infrastructure space.",
        tags: ["Brand Architecture", "Industrial Design", "Logo Design"],
        deliverables: ["Primary Mark", "Typography System", "Brand Book"],
        phase: "Chapter 01 • Brand Emblem"
      },
      {
        title: "MAKING THE FIRST IMPRESSION COUNT",
        description: "DCrafted DLS Infrastructure digital introduction for LinkedIn, establishing the brands visual language and communicating its construction expertise through a bold, structured, and professional first impression.",
      },
         {
    title: "TURNING INDUSTRY NEWS INTO BRAND STORIES",
    description:
      "Developed a weekly LinkedIn news series covering construction and infrastructure developments, turning timely industry updates into branded visual stories that keep JDS Infra informed, relevant, and connected to its audience."
  },
    {
    title: "MAKING CONSTRUCTION KNOWLEDGE CLICK",
    description:
      "Created a weekly “Did You Know?” series that turns construction and civil engineering facts into simple, engaging visual stories designed to educate and spark curiosity on LinkedIn."
  },
  {
    title: "BUILDING A WEEKLY CONTENT SERIES",
    description:
      "Created and directed a weekly LinkedIn series that transforms construction concepts into engaging visual stories — making technical knowledge easier to understand while building a consistent voice for JDS Infra."
  },
    {
    title: "PUTTING THE LEADERSHIP IN FRAME",
    description:
      "Directed a cinematic introduction film for DLS Infra’s founder, crafted to humanize the brand and launched as a boosted social campaign to build awareness and reach."
  },
   {
    title: "FROM CONVERSATIONS TO CONTENT",
    description:
      "Reimagined meeting footage into engaging short-form reels for Instagram and Facebook, transforming industry conversations into timely, platform-ready stories built for attention and shareability."
  }
    ]
  },
  {
    id: "the-hangout",
    client: "The Hangout",
    title: "The Hangout",
    summary: "Created branding, social media campaigns, photography, and promotional creatives to build a memorable customer experience.",
    categoryLabel: "Brand Experience",
    role: "Creative Director & Lead Filmmaker",
    description: "Created branding, social media campaigns, photography, and promotional creatives to build a memorable customer experience.",
    year: "2023",
    services: ["Creative Direction", "Food Photography", "Cinematography", "Social Media"],
    tools: ["DaVinci Resolve", "Lightroom", "Photoshop", "Premiere Pro", "Canva"],
    images: [
      hangoutCoverImg,
      "public/Hangout/HG_Outro.mp4",
      "public/Hangout/Little.png",
      "public/Hangout/Hangout_Poster.jpg",
      "public/Hangout/Blue.png",
      "public/Hangout/Slim_C.mp4",
      "public/Hangout/Over_Pizza.png",
      "public/Hangout/Cold C.mp4",
      "public/Hangout/Offer.jpg",
      "public/Hangout/Shoba_C.mp4"
    ],
    slides: [
      {
        title: "BUILDING A BRAND PEOPLE WANT TO HANG OUT WITH",
        description: "The Hangout is a contemporary café designed around food, connection, and youthful energy. As Creative Director, I shaped its branding, visual language, menu experiences, character-led storytelling, and digital presence",
        tags: ["Brand Identity", "Social Direction", "Visual Tone"],
        deliverables: ["Brand Guideline", "Menu Design", "Social Kit"],
        phase: "Chapter 01 • Brand Concept"
      },
 {
    title: "CREATING A SIGNATURE BRAND MOMENT",
    description:
      "Designed a reusable logo outro that gives every Hangout video a consistent brand identity, turning the final seconds of each story into a recognizable signature."
  },
  {
    title: "MEET LITTLE CRUST",
    description:
      "Designed Little Crust as The Hangout’s playful pizza chef — a character built to bring the brand to life through relatable, youthful, and character-led content."
  },
  {
    title: "DESIGNING THE CRAVING",
    description:
      "Created vibrant food-led campaigns that turn The Hangout’s menu into scroll-stopping visual stories, blending product photography, playful design, and youthful brand energy."
  },
  {
    title: "CAPTURING THE CRAVING",
    description:
      "Transformed a simple beverage into an engaging visual through thoughtful composition, styling, and product-focused photography designed for The Hangout’s digital presence."
  },
  {
    title: "SERVING FOOD. SERVING CONTENT.",
    description:
      "Transformed The Hangout’s food into engaging short-form reels, using trending formats, dynamic visuals, and creative editing to capture attention across social media."
  },
  {
    title: "MAKING EVERY SLICE COUNT",
    description:
      "Art-directed and captured a product-focused pizza visual for The Hangout, using composition, styling, and visual detail to make the food look inviting and crave-worthy across digital media."
  },
  {
    title: "TURNING A SIGNATURE DISH INTO A STORY",
    description:
      "Conceptualized, scripted, shot, and edited a feature video around The Hangout’s signature Cold Pizza — taking the story from the kitchen to the screen and publishing it across social platforms."
  },
  {
    title: "TURNING OFFERS INTO CAMPAIGNS",
    description:
      "Developed promotional offers for The Hangout and translated them into bold, attention-grabbing campaign creatives designed to drive dine-in visits and social engagement."
  },
  {
    title: "CAPTURING THE MOMENT, IN THE MOMENT",
    description:
      "Shot and edited event footage on the spot, transforming live moments into an engaging social reel designed to capture the energy and experience in real time."
  }
    ]
  },
  {
    id: "hyderabad-biryani-house",
    client: "Hyderabad Biryani House",
    title: "Hyderabad Biryani House",
    summary: "Elevating a heritage food brand with modern creative direction.",
    categoryLabel: "Brand Experience",
    role: "Creative Director",
    description: "Elevating a heritage food brand with modern creative direction.",
    year: "2024",
    services: ["Heritage Rebrand", "Culinary Photography", "Packaging Design", "Store Experience"],
    tools: ["Photoshop", "Illustrator", "Lightroom", "InDesign"],
    images: [
      hbhCoverImg,
      "public/Hyderabad/HB_Outro.mp4",
      "public/Hyderabad/MIMI.png",
      "public/Hyderabad/Kg.mp4",
      "public/Hyderabad/Official_Poster.jpg",
      "public/Hyderabad/Mandi_Naan.png",
      "public/Hyderabad/Chicken_M.png",
      "public/Hyderabad/Tandori Mandi.mp4"
    ],
    slides: [
      {
        title: "CRAFTING A BRAND ROOTED IN TRADITION",
        description: "Hyderabad Biryani House is a traditional dining experience centered around authentic Hyderabadi flavours, wood-fire cooking, and the rich culture of biryani. As Creative Director, I shaped its visual identity, storytelling, character-led content, and digital presence.",
        tags: ["Brand Heritage", "Creative Direction", "Typography"],
        deliverables: ["Rebranded Logo", "Royal Color Palette", "Visual Guidelines"],
        phase: "Chapter 01 • Heritage Strategy"
      },
      {
        title: "CREATING A SIGNATURE BRAND FINISH",
        description: "Created a reusable logo outro that gives every Hyderabad Biryani House video a consistent and recognizable finish across its digital presence.",
      },
      {
        title: "BRINGING TRADITION TO LIFE",
        description: "Developed a signature Hyderabadi chef character to personify the brand, blending traditional culinary identity with modern, character-led storytelling across digital media.",
      },
      {
        title: "CAPTURING THE EXPERIENCE, NOT JUST THE SPACE",
        description: "Directed an end-to-end restaurant film, from on-location shooting to editing and digital publishing, capturing the atmosphere, food, and identity of Hyderabad Biryani House for its online audience.",
      },
      {
        title: "TURNING FLAVOUR INTO VISUALS",
        description: "Designed a series of promotional creatives for Hyderabad Biryani House, combining traditional visual cues, food-led storytelling, and clear messaging to create engaging digital communication",
      },
      {
        title: "MAKING EVERY DISH TELL A STORY",
        description: "Created a visual food series that brings Hyderabad Biryani House’s dishes to life through thoughtful composition, styling, and product-focused photography.",
      },
      {
        title: "THE DISH THAT DEFINES THE BRAND",
        description: "Captured and created a hero food visual around Hyderabad Biryani House’s most-loved Chicken Mandi, using composition, styling, and photography to make its signature dish the centrepiece of the brand’s digital storytelling",
      },
      {
        title: "FROM FIRE TO PLATE",
        description: "Filmed the Tandoori experience from preparation to the final plate, using cinematic food storytelling to showcase the craft, heat, and transformation behind the dish.",
      }
    ]
  },
  {
    id: "roxx-and-pixels",
    client: "Roxx And Pixels",
    title: "Roxx And Pixels",
    summary: "Curating sleek photography campaigns, editorial assets, and vibrant brand-focused social aesthetics.",
    categoryLabel: "Creative Campaign",
    role: "Creative Director",
    description: "Curating high-end visual sets, digital marketing systems, and editorial photography campaigns to express clean product storytelling.",
    year: "2023 - 2024",
    services: ["Studio Photography", "Product Retouching", "Campaign Strategy", "Editorial Design"],
    tools: ["Photoshop", "Lightroom", "Figma", "Illustrator", "Capture One"],
    images: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200",
      "public/Roxx/Ab.mp4",
      "public/Roxx/B.jpg",
      "public/Roxx/C.jpg",
      "public/Roxx/Bab.mp4",
      "public/Roxx/Twotriumph.mp4",
      "public/Roxx/Tools.png",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200"
    ],
    slides: [
      {
        title: "BEHIND THE PIXELS",
        description: "Roxx & Pixels is my personal creative space — where I explore photography, filmmaking, visual storytelling, and ideas beyond the brief. A place to experiment, create, and simply follow the camera wherever the story leads.",
      },
      {
        title: "SEEING THE WORLD THROUGH A LENS",
        description: "This is where ideas become frames — shooting, experimenting, and chasing the moments that turn into stories.",
      },
      {
        title: "The Lens Captures",
        description: "A collection of personal photographs exploring composition, light, perspective, and the details that catch my eye.",
      },
      {
        title: "The Lens Captures",
        description: "A collection of personal photographs exploring composition, light, perspective, and the details that catch my eye.",
      },
      {
        title: "A RIDE, FRAMED MY WAY",
        description: "A self-directed cinematic experiment exploring movement, atmosphere, framing, and visual storytelling through a personal automotive film.",
      },
      {
        title: "TWO BEAUTIFUL MACHINES, SHOT BY ONE",
        description: "Giving an cinematic movement, atmosphere, framing, and visual storytelling through a personal automotive filming expertise.",
      },
      {
        title: "THE TOOLS BEHIND THE WORK",
        description: "From editing and design to AI-assisted ideation and production, I use these tools that turn an idea into something real, but the tools keep changing and creative thinking stays. ",
      },
      {
        title: "THERE'S ALWAYS ANOTHER FRAME",
        description: "Roxx & Pixels is where I keep exploring — one idea, one frame, and one experiment at a time.",
      },
    ]
  }
];

const ENGINEERING_PROJECTS: LocalProject[] = [
  {
    id: "christ-university",
    client: "Christ University",
    title: "Christ University",
    summary: "Academic research and engineering prototyping, executing robotics validation and advanced system designs.",
    categoryLabel: "Engineering",
    role: "Systems Research",
    description: "Academic research and engineering prototyping, executing robotics validation and advanced system designs.",
    year: "2023",
    services: ["Systems Research", "Embedded Firmware", "Kinematic Modeling", "Robotics Prototyping"],
    tools: ["Embedded C++", "MATLAB", "ROS2", "SolidWorks", "Eagle PCB"],
    images: [
      christUnivCoverImg,
      "public/Christ/TECHIE.jpg",
      "public/Christ/RAS.JPG",
      "public/Christ/Fire.mp4",
      "public/Christ/Title.jpg",
      "public/Christ/RSIVP.jpg",
      "public/Christ/RSangamm.jpg",
      "public/Christ/RSangam.jpg",
      "public/Christ/BOTCom.jpg",
      "public/Christ/Techexpo.mp4",
      "public/Christ/AMR.jpg",
      "public/Christ/Robobig.mp4",
      "public/Christ/Robo Dog.mp4",
      "public/Christ/Ic.mp4",
      "public/Christ/acsa.jpg",
      "public/Christ/SJ.jpg",
      "public/Christ/NuudiP.jpg",
      "public/Christ/Nuudi.mp4",
      "public/Christ/HGP.jpg",
      "public/Christ/HGGP.jpg",
      "public/Christ/Hh.mp4",
      "public/Christ/CSA_Goat.jpg",
      "public/Christ/AuroraP.jpg",
      "public/Christ/Aurora.mp4"
    ],
    slides: [
{
        title: "WHERE THE JOURNEY BEGAN",
        description: "Four years that gave me more than an engineering degree, they gave me people to lead, ideas to build, communities to serve, and experiences that shaped who I am today.",
      },
      {
        title: "FINDING MY VOICE",
        description: "From standing in classrooms to speaking before teams and audiences, Christ pushed me to step forward, communicate with confidence, and become comfortable taking the lead.",
      },
      {
        title: "LEADING THE ROBOTICS COMMUNITY",
        description: "As an IEEE RAS Advisor, I supported robotics initiatives, mentored students, and helped shape workshops, competitions, and technical activities beyond the classroom.",
      },
      {
        title: "IMAGINING WHAT ROBOTICS COULD BECOME",
        description: "One of my early experiences of turning a technical idea into something I could explain, visualise, and present, exploring how robotics could be applied to future emergency-response systems.",
      },
      {
        title: "THE FIRST TIME WE BUILT TO COMPETE",
        description: "From building and testing robotic systems to seeing our work recognised, these early competitions taught me the value of iteration, teamwork, and solving problems under pressure.",
      },
      {
        title: "FROM PARTICIPANT TO LEADER",
        description: "As Vice President of the Robotics Society of India student chapter, I moved from participating in robotics activities to leading technical initiatives, events, and teams across a 200+ member student community.",
      },
      {
        title: "BUILDING THE STAGE FOR OTHERS",
        description: "Hosted an All India Battle Bot competition, bringing teams together around engineering, competition, and innovation — and learning that leadership is often about creating opportunities for others to build.",
      },
      {
        title: "THE TEAM THAT MADE IT WORTH IT",
        description: "More than 45 teams. Countless hours of planning. One final event with the people who made this chapter unforgettable. Looking back, this wasn't just an event, it was the last big chapter we built together.",
      },
      {
        title: "BUILDING SOMETHING WORTH JUDGING",
        description: "Designed and integrated the mechanical structure and drivetrain of our competition BattleBot, combining mechanical design, fabrication, and system integration into a working competitive machine.",
      },
      {
        title: "TURNING EVENTS INTO EXPERIENCES",
        description: "As Vice President of RSI, I helped organise and host TechExpo — bringing robotics demonstrations, technical activities, and students together through a shared platform for innovation.",
      },
      {
        title: "SEEING AUTONOMY IN MOTION",
        description: "An early glimpse into autonomous mobile robotics — observing an AMR in operation and connecting classroom concepts with real-world robotic movement and automation.",
      },
      {
        title: "STRUGGLES BEHIND A SUCCESSFUL EVENT ",
        description: "Beyond the stage, TechExpo was a lesson in coordination — managing people, activities, movement, and the many details that turn a technical event into a complete experience.",
      },
      {
        title: "BUILDING A ROBOT FROM THE GROUND UP",
        description: "Designed a Bluetooth-controlled quadruped robot with servo-driven locomotion, combining mechanical design, electronics, wireless control, and coordinated movement.",
      },
      {
        title: "THE PROJECT THAT DEFINED MY ENGINEERING JOURNEY",
        description: "Developed a modular Arduino-based Sensor Trainer Kit for real-time data acquisition, sensor interfacing, calibration, data visualisation, and actuator control — turning complex embedded concepts into a practical learning platform.",
      },
      {
        title: "ENGINEERING WITH A PURPOSE",
        description: "Through Centre for Social Action, I worked with volunteers and students beyond the university environment, taking learning into communities and exploring problems from the ground level.",
      },
      {
        title: "WHERE CSA BEGAN FOR ME",
        description: "My first year began with volunteering, sitting and teaching government-school students, and discovering how meaningful it can be to simply give someone your time and attention.",
      },
      {
        title: "AN IDEA THAT FOUND A CLASSROOM",
        description: "Started Nuudi Kannada classes as part of my work in education and skill development, creating a space where students could learn, participate, and connect through language.",
      },
      {
        title: "TEACHING BECAME A TWO-WAY JOURNEY",
        description: "What began as an initiative became a shared learning experience, teaching Kannada while learning patience, communication, and the responsibility that comes with helping others grow.",
      },
      {
        title: "LEARNING BEYOND THE TEXTBOOK",
        description: "Took education beyond academics through interactive sessions on health, hygiene, and everyday awareness, encouraging students to learn through conversation and participation.",
      },
      {
        title: "WHEN EVERY HAND WENT UP",
        description: "I asked one question and suddenly an entire classroom had an answer. Moments like this reminded me why teaching was never just about delivering a lesson.",
      },
      {
        title: "LEARNING THROUGH PARTICIPATION",
        description: "Creating an environment where students could ask, respond, participate, and feel heard — turning a simple classroom session into an experience they could actively be part of.",
      },
      {
        title: "EQUALLY LEARNING ABOUT ANIMALS, WHERE THEY ARE NO LESS THEN HUMANS",
        description: "Community visits taught me that impact isn't always found in big moments. Sometimes it is found in stepping into unfamiliar places, unqiue innocent creatures, meeting people where they are, and simply being present with that nature.",
      },
      {
        title: "WHEN THE COMMUNITY CAME TOGETHER",
        description: "A flagship Education & Skill Development initiative that brought together government-school students, volunteers, and mentors — turning months of effort into one shared moment.",
      },
      {
        title: "THE CHAPTER I WILL ALWAYS CARRY",
        description: "Hearing hundreds of voices come together after everything we had built, that was the moment I realised college wasn't just about what I had learned. It was about the people I had grown with, the lives I had touched, and the memories we created together.",
      },
    ]
  },
  {
    id: "greaves-mobility",
    client: "Greaves Electric Mobility",
    title: "Greaves Electric Mobility",
    summary: "Worked in EV Technology & Systems Engineering, supporting vehicle validation, compliance documentation, and systems integration.",
    categoryLabel: "Engineering",
    role: "EV Systems Engineer",
    description: "Worked in EV Technology & Systems Engineering, supporting vehicle validation, compliance documentation, and systems integration.",
    year: "2024",
    services: ["EV Systems Engineering", "Powertrain Validation", "CAN Bus Protocols", "Compliance Safety"],
    tools: ["CANalyzer", "Vector CANoe", "MATLAB / Simulink", "AutoCAD", "Python"],
    images: [
      greavesCoverImg,
      "public/Greaves/A.jpg",
      "public/Greaves/B.jpg",
      "public/Greaves/C.jpg",
      "public/Greaves/D.jpg",
      "public/Greaves/E.jpg",
      "public/Greaves/FG.mp4"
    ],
    slides: [
{
        title: "BUILDING THE FUTURE OF ELECTRIC MOBILITY",
        description: "Greaves Electric Mobility is an EV manufacturing company focused on developing and delivering EV solutions across 2-wheelers, 3-wheelers, E-carts, and E-Rickshaw platforms.",
      },
{
        title: "ENGINEERING INTERN",
        description: "Worked as an Advanced Engineering & Systems Engineering Intern at Greaves Electric Mobility, contributing to EV system validation, component verification, regulatory compliance, and certification across 2W, E-cart/E-Rickshaw, and L5 platforms.",
      },
      {
        title: "System Validation",
        description: "Reviewed Type Approval Certificates, technical documentation, and certification requirements for critical EV subsystems including batteries, controllers, and DC-DC converters.",
      },
      {
        title: "Regulatory & Certification",
        description: "Reviewed Type Approval Certificates, technical documentation, and certification requirements for critical EV subsystems including batteries, controllers, and DC-DC converters.",
      },
      {
        title: "CONNECTING ENGINEERING & COMPLIANCE",
        description: "Coordinated with R&D teams and testing agencies to review performance reports, address compliance requirements, and support certification workflows across multiple vehicle variants.",
      },
      {
        title: "BEYOND THE ENGINEERING ROLE",
        description: "Alongside my technical work, I contributed to internal creative communication — producing a farewell film and designing personalized engraved gifts to commemorate departing team members.",
      },
      {
        title: "BEYOND THE ENGINEERING ROLE",
        description: "Alongside my technical work, I contributed to internal creative communication — producing a farewell film and designing personalized engraved gifts to commemorate departing team members.",
      },
    ]
  },
  {
    id: "abb-automation",
    client: "ABB India",
    title: "ABB India",
    summary: "Applying automation principles through industrial robotics.",
    categoryLabel: "Engineering",
    role: "Robotics Integrator",
    description: "Applying automation principles through industrial robotics and automated validation frameworks.",
    year: "2023",
    services: ["Robotics Integration", "PLC & HMI Programming", "Motion Kinematics", "Line Automation"],
    tools: ["ABB RobotStudio", "RAPID", "Siemens TIA Portal", "SCADA", "SolidWorks"],
    images: [
      "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=1200",
      "public/ABB/Abb.mp4",
      "public/ABB/AbbbC.mp4",
      "public/ABB/Abbbb.mp4",
      "public/ABB/Abbbbbb.mp4"
    ],
    slides: [
{
        title: "FROM CODE TO MOTION",
        description: "ABB is a global industrial technology company specialising in automation, robotics, electrification and engineering solutions. As an Industrial Robotics Intern, I gained hands-on exposure to ABB IRB 1200 robots, RAPID programming, offline simulation and basic robotic system integration.",
      },
      {
        title: "PROGRAMMING THE IRB 1200",
        description: "Worked with the ABB IRB 1200 and explored basic RAPID programming for motion control and robotic task execution, developing an understanding of how programmed commands translate into physical robot movement.",
      },
      {
        title: "PICK. MOVE. PLACE.",
        description: "Applied robotic programming concepts to pick-and-place operations, working with pneumatic grippers and external I/O to understand basic task integration and automated material handling.",
      },
      {
        title: "BUILDING THE ROBOTIC WORKFLOW",
        description: "Explored the relationship between robot motion, coordinate systems, grippers and external inputs while developing practical understanding of robotic task integration.",
      },
      {
        title: "FROM SIMULATION TO REAL MOTION",
        description: "Used RobotStudio to explore offline programming, simulation, motion planning and trajectory configuration before translating robotic concepts into physical movement.",
      },
    ]
  },
  {
    id: "sree-lakshmi-enterprises",
    client: "Sree Lakshmi Enterprises",
    title: "Sree Lakshmi Enterprises (SLE)",
    summary: "Systems integration, custom manufacturing automation, and industrial control layouts.",
    categoryLabel: "Engineering",
    role: "Automation Specialist",
    description: "Optimized complex industrial wiring blueprints, established critical safety protocols, and automated legacy systems.",
    year: "2022 - 2023",
    services: ["Control Panel Engineering", "Industrial Retrofitting", "Electrical Wiring Schematics", "Automation Safety"],
    tools: ["AutoCAD Electrical", "PLC Logic", "Pneumatics Designer", "EPLAN"],
    images: [
      "public/SLE/A.jpg",
      "public/SLE/B.jpg",
      "public/SLE/C.jpg",
      "public/SLE/D.jpg",
      "public/SLE/E.jpg",
      "public/SLE/F.jpg",
      "public/SLE/G.jpg"
    ],
    slides: [
    {
        title: "FROM CAD TO THE MACHINE FLOOR",
        description: "Sree Lakshmi Enterprises is a manufacturing and engineering company working with precision components and industrial fabrication. As a Robotics & CNC Intern, I gained hands-on exposure to CAD/CAM workflows, CNC machining, fabrication, and mechanical assembly.",
      },
      {
        title: "PRECISION THROUGH CNC",
        description: "Gained hands-on exposure to CNC machining processes, working with aluminium and stainless-steel components while understanding machining operations and precision requirements.",
      },
      {
        title: "FROM TOOLPATH TO COMPONENT",
        description: "Worked around CNC milling operations and CAD/CAM workflows, developing an understanding of tool selection, machining parameters, and the transition from digital designs to physical components.",
      },
      {
        title: "INSIDE THE MANUFACTURING WORKFLOW",
        description: "Experienced the complete shop-floor environment across CNC machining, fabrication, material handling, and component production while working alongside manufacturing teams.",
      },
      {
        title: "ENGINEERING IN THE PHYSICAL WORLD",
        description: "Gained practical exposure to fabrication and mechanical processes, seeing how engineering concepts translate into formed, machined, and assembled components.",
      },
      {
        title: "LEARNING ON THE SHOP FLOOR",
        description: "Worked alongside experienced manufacturing professionals, building practical understanding of machining, fabrication, assembly, and engineering workflows beyond the classroom.",
      },
      {
        title: "AN EXPERIENCE BUILT IN PRACTICE",
        description: "An early industry experience that strengthened my understanding of manufacturing, mechanical systems, CNC processes, and practical engineering problem-solving."
      }
    ]
  }
];

const ALL_PROJECTS = [...CREATIVE_PROJECTS, ...ENGINEERING_PROJECTS];

const getSlideData = (project: LocalProject, index: number): SlideData => {
  if (project.slides && project.slides[index]) {
    return project.slides[index];
  }
  return {
    title: `${project.title} — Showcase 0${index + 1}`,
    description: project.description,
    tags: [project.categoryLabel, project.role],
    phase: `Slide 0${index + 1}`
  };
};

const isVideoUrl = (url?: string): boolean => {
  if (!url) return false;
  return (
    url.startsWith('data:video/') ||
    url.startsWith('blob:') ||
    /\.(mp4|webm|ogg|mov|m4v)($|\?)/i.test(url)
  );
};

export default function Projects() {
  const [projectsList] = useState<LocalProject[]>(ALL_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<LocalProject | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  // Keyboard navigation for image gallery inside the modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedProject) return;
      if (e.key === 'ArrowLeft') {
        handlePrevImage();
      } else if (e.key === 'ArrowRight') {
        handleNextImage();
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, currentImageIndex]);

  const handlePrevImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => 
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => 
      prev === selectedProject.images.length - 1 ? 0 : prev + 1
    );
  };

  // Touch handlers for swipe support on mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (diffX > 50) {
      handlePrevImage();
    } else if (diffX < -50) {
      handleNextImage();
    }
    touchStartX.current = null;
  };

  // Project navigation (Previous / Next Project) inside modal
  const handlePrevProject = () => {
    if (!selectedProject) return;
    const currentIndex = projectsList.findIndex(p => p.id === selectedProject.id);
    const prevIndex = (currentIndex - 1 + projectsList.length) % projectsList.length;
    setSelectedProject(projectsList[prevIndex]);
    setCurrentImageIndex(0);
    setIsZoomed(false);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = projectsList.findIndex(p => p.id === selectedProject.id);
    const nextIndex = (currentIndex + 1) % projectsList.length;
    setSelectedProject(projectsList[nextIndex]);
    setCurrentImageIndex(0);
    setIsZoomed(false);
  };

  const renderTile = (project: LocalProject, isCreative = false) => {
    const isJds = project.id === 'jds-infra';
    const coverImage = project.images && project.images.length > 0 ? project.images[0] : null;
    const isCoverVideo = coverImage ? isVideoUrl(coverImage) : false;

    return (
      <motion.div
        key={project.id}
        variants={itemVariants}
        whileHover={{ y: -6 }}
        onClick={() => {
          setSelectedProject(project);
          setCurrentImageIndex(0);
        }}
        className={`group relative rounded-[24px] border cursor-pointer transition-all duration-500 overflow-hidden shadow-2xl min-h-[360px] md:min-h-[400px] flex flex-col justify-between p-6 md:p-8
          ${isJds 
            ? 'border-[#F0DC6A]/30 hover:border-[#F0DC6A]/70 bg-[#082038]' 
            : 'border-white/10 hover:border-[#F0DC6A]/50 bg-[#121215]'}`}
      >
        {/* Full background image or video placement - showcase cover artwork */}
        <div className="absolute inset-0 bg-[#0d0e12] overflow-hidden flex items-center justify-center">
          {coverImage && (
            <>
              {isCoverVideo && (
                <video
                  src={coverImage}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0 z-0"
                />
              )}
              <img
                src={coverImage}
                alt={`${project.title} Brand Asset`}
                style={{ width: '900px', height: '400px' }}
                className={`w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out ${
                  isCoverVideo ? 'opacity-0 absolute pointer-events-none' : 'block z-0'
                }`}
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </>
          )}
          {/* Subtle dark overlay for text legibility over background image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20 opacity-80 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none z-10" />
        </div>

        {/* Top Bar: Brand Category badge and Arrow button in top-right */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-[#F0DC6A] uppercase tracking-[0.22em] bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#F0DC6A]/35 shadow-md font-semibold">
              {project.categoryLabel}
            </span>
            {isCoverVideo && (
              <span className="font-mono text-[9px] text-white bg-black/70 backdrop-blur-md px-2 py-1 rounded-full border border-white/20 flex items-center gap-1">
                <Film className="w-2.5 h-2.5 text-[#F0DC6A]" /> Video
              </span>
            )}
          </div>

          <div className="w-10 h-10 rounded-full border border-white/25 bg-black/50 backdrop-blur-md flex items-center justify-center text-[#F0DC6A] group-hover:bg-[#F0DC6A] group-hover:text-black group-hover:border-[#F0DC6A] group-hover:scale-110 transition-all duration-300 shadow-lg">
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
          </div>
        </div>

        {/* Bottom Info Overlay */}
        <div className="relative z-10 flex flex-col gap-1.5 mt-auto pt-16">
          <h4 className="font-display text-2xl md:text-3xl text-white font-normal tracking-wide drop-shadow-md group-hover:text-[#F0DC6A] transition-colors duration-300">
            {project.title}
          </h4>
          <p className="text-xs md:text-sm text-gray-200/90 font-light leading-relaxed max-w-lg drop-shadow line-clamp-2">
            {project.description}
          </p>
        </div>
      </motion.div>
    );
  };

  const activeSlide = selectedProject ? getSlideData(selectedProject, currentImageIndex) : null;

  return (
    <section id="projects" className="relative py-28 md:py-36 bg-[#09090B] overflow-hidden border-t border-white/5">
      {/* Premium ambient radial glows */}
      <div className="absolute top-[25%] right-[-15%] w-[600px] h-[600px] rounded-full bg-[#F0DC6A]/3 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[-15%] w-[500px] h-[500px] rounded-full bg-white/1 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight uppercase leading-none select-none italic font-normal">
              FEATURED <br />
              <span className="text-[#F0DC6A] block mt-1 font-normal">
                WORKS
              </span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-base text-[#B8B8B8] leading-relaxed font-light font-sans tracking-wide">
              A BLEND OF CREATIVE DIRECTION, TECHNOLOGY AND ENGINEERING THINKING 
            </p>
          </div>
        </div>

        {/* 50/50 Editorial Column Showcase */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Creative Direction */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-2">
              <h3 className="font-display text-xl text-white uppercase tracking-wider font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F0DC6A] drop-shadow-[0_0_8px_rgba(240,220,106,0.6)]" />
                Creative Direction
              </h3>
            </div>
            <div className="flex flex-col gap-5">
              {projectsList.filter(p => CREATIVE_PROJECTS.some(c => c.id === p.id)).map((proj) => renderTile(proj, true))}
            </div>
          </div>

          {/* Right Column: Engineering */}
          <div className="flex flex-col gap-6 lg:mt-0">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-2">
              <h3 className="font-display text-xl text-white uppercase tracking-wider font-semibold flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#F0DC6A] drop-shadow-[0_0_8px_rgba(240,220,106,0.6)]" />
                Engineering
              </h3>
            </div>
            <div className="flex flex-col gap-5">
              {projectsList.filter(p => ENGINEERING_PROJECTS.some(e => e.id === p.id)).map((proj) => renderTile(proj, false))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Synchronized Storytelling Modal */}
      <AnimatePresence>
        {selectedProject && activeSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[#070708]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0.03 }}
              className="w-full max-w-6xl h-[94vh] md:h-[88vh] bg-[#101013] border border-white/10 rounded-[24px] overflow-hidden shadow-2xl flex flex-col relative"
            >
              {/* Top Modal Header */}
              <div className="px-6 py-4 border-b border-white/10 bg-[#141418] flex items-center justify-between shrink-0 z-30">
                <h3 className="font-display text-lg md:text-xl text-white truncate font-normal tracking-wide">
                  {selectedProject.title}
                </h3>

                <div className="flex items-center gap-3">
                {/* CLOSE BUTTON */}
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      setIsZoomed(false);
                    }}
                    aria-label="Close modal"
                    className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 hover:border-[#F0DC6A] text-white hover:text-[#F0DC6A] transition-all duration-300 shadow-lg cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Modal Body */}
              <div className="flex-1 min-h-0 overflow-y-auto p-5 md:p-8 no-scrollbar">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 h-full items-start">
                  
                  {/* Left Column: Image / Video Stage & Gallery */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    
                    {/* Stage Box */}
                    <div className="relative w-full aspect-[16/10] max-h-[380px] md:max-h-[440px] rounded-2xl overflow-hidden bg-[#070709] border border-white/10 shadow-2xl flex items-center justify-center group/stage">
                      
                      {/* Badge indicator for Video vs Image */}
                      <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
                        <span className="font-mono text-[10px] text-[#F0DC6A] bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#F0DC6A]/30 flex items-center gap-1.5 uppercase tracking-wider font-semibold">
                          {isVideoUrl(selectedProject.images[currentImageIndex]) ? (
                            <>
                              <Film className="w-3 h-3 text-[#F0DC6A]" />
                              <span>Video Media</span>
                            </>
                          ) : (
                            <>
                              <ImageIcon className="w-3 h-3 text-[#F0DC6A]" />
                              <span>Image Media</span>
                            </>
                          )}
                        </span>
                      </div>

                      {/* Main Media View (Video or Image) */}
                      <div 
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        onClick={() => {
                          if (!isVideoUrl(selectedProject.images[currentImageIndex])) {
                            setIsZoomed(!isZoomed);
                          }
                        }}
                        className={`w-full h-full overflow-hidden flex items-center justify-center relative ${
                          !isVideoUrl(selectedProject.images[currentImageIndex]) ? 'cursor-zoom-in' : ''
                        } ${isZoomed ? 'bg-black' : ''}`}
                      >
                        <AnimatePresence mode="wait">
                          {isVideoUrl(selectedProject.images[currentImageIndex]) ? (
                            <motion.div
                              key={`vid-${selectedProject.id}-${currentImageIndex}`}
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.96 }}
                              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              className="w-full h-full flex items-center justify-center relative"
                            >
                              <video
                                src={selectedProject.images[currentImageIndex]}
                                controls
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-contain select-none max-h-[440px]"
                              />
                            </motion.div>
                          ) : (
                            <motion.img
                              key={`img-${selectedProject.id}-${currentImageIndex}`}
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: isZoomed ? 1.18 : 1 }}
                              exit={{ opacity: 0, scale: 0.96 }}
                              transition={{
                                duration: 0.45,
                                ease: [0.16, 1, 0.3, 1]
                              }}
                              src={selectedProject.images[currentImageIndex]}
                              alt={`${selectedProject.title} - ${activeSlide.title}`}
                              className="w-full h-full object-contain select-none"
                              referrerPolicy="no-referrer"
                            />
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Chevrons */}
                      {selectedProject.images.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePrevImage();
                            }}
                            aria-label="Previous slide"
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-white/20 text-white hover:text-[#F0DC6A] hover:border-[#F0DC6A] hover:bg-black transition-all duration-300 cursor-pointer shadow-xl z-20"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNextImage();
                            }}
                            aria-label="Next slide"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-white/20 text-white hover:text-[#F0DC6A] hover:border-[#F0DC6A] hover:bg-black transition-all duration-300 cursor-pointer shadow-xl z-20"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Thumbnail Indicators & Upload Trigger */}
                    <div className="flex gap-2.5 overflow-x-auto py-1 no-scrollbar items-center">
                      {selectedProject.images.map((img, idx) => {
                        const isActive = idx === currentImageIndex;
                        const isVid = isVideoUrl(img);
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              setCurrentImageIndex(idx);
                              setIsZoomed(false);
                            }}
                            className={`relative h-14 w-20 rounded-xl overflow-hidden border shrink-0 transition-all duration-300 cursor-pointer ${
                              isActive
                                ? 'border-[#F0DC6A] opacity-100 scale-105 shadow-md shadow-[#F0DC6A]/20'
                                : 'border-white/10 opacity-40 hover:opacity-80'
                            }`}
                          >
                            {isVid ? (
                              <div className="w-full h-full bg-black relative flex items-center justify-center">
                                <video
                                  src={img}
                                  muted
                                  playsInline
                                  className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                  <Play className="w-3.5 h-3.5 text-[#F0DC6A] fill-[#F0DC6A]" />
                                </div>
                              </div>
                            ) : (
                              <img
                                src={img}
                                alt=""
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            )}
                          </button>
                        );
                      })}

                    </div>
                  </div>

                  {/* Right Column: Clean Editorial Presentation */}
                  <div className="lg:col-span-5 flex flex-col justify-between bg-[#141418]/60 border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden min-h-[380px] h-full">
                    
                    {/* Top Section: Project Name & Synchronized Slide Content */}
                    <div className="flex flex-col gap-6">
                      
                      {/* 1. Project Name */}
                      <h3 className="font-mono text-xs text-[#F0DC6A] uppercase tracking-[0.25em] font-semibold">
                        {selectedProject.client || selectedProject.title}
                      </h3>

                      {/* 2 & 3. Synchronized Slide Heading & Description with Apple-style smooth transitions */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`slide-info-${selectedProject.id}-${currentImageIndex}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="flex flex-col gap-4"
                        >
                          {/* Slide Heading */}
                          <motion.h4
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display text-2xl md:text-3xl lg:text-4xl text-white font-normal uppercase tracking-wide leading-tight"
                          >
                            {activeSlide.title}
                          </motion.h4>

                          {/* Short Description */}
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                            className="text-sm md:text-base text-gray-300 font-sans font-light leading-relaxed max-w-lg"
                          >
                            {activeSlide.description}
                          </motion.p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Bottom Static Information: Role & Client ONLY */}
                    <div className="pt-6 border-t border-white/10 mt-8">
                      <div className="grid grid-cols-2 gap-6 font-mono text-xs">
                        <div>
                          <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-medium">
                            Role
                          </span>
                          <span className="text-white font-sans text-xs md:text-sm font-light block truncate">
                            {selectedProject.role}
                          </span>
                        </div>

                        <div>
                          <span className="block text-[10px] text-white/40 uppercase tracking-widest mb-1.5 font-medium">
                            Client
                          </span>
                          <span className="text-white font-sans text-xs md:text-sm font-light block truncate">
                            {selectedProject.client}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* Bottom Project Navigation Bar */}
              <div className="px-6 py-3.5 bg-[#141418] border-t border-white/10 flex items-center justify-between gap-4 shrink-0 z-30">
                <button
                  onClick={handlePrevProject}
                  className="px-4 py-2 rounded-full border border-white/15 hover:border-[#F0DC6A] text-xs font-mono text-gray-300 hover:text-[#F0DC6A] bg-white/5 hover:bg-[#F0DC6A]/10 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  ← Previous Project
                </button>

                <div className="hidden sm:block text-xs font-mono text-white/40">
                  {selectedProject.title}
                </div>

                <button
                  onClick={handleNextProject}
                  className="px-4 py-2 rounded-full border border-white/15 hover:border-[#F0DC6A] text-xs font-mono text-gray-300 hover:text-[#F0DC6A] bg-white/5 hover:bg-[#F0DC6A]/10 transition-all duration-300 cursor-pointer flex items-center gap-2"
                >
                  Next Project →
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}



