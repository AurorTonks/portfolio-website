import json

# Create comprehensive resume data based on the Word document
resume_data = {
    "name": "Aishwarya Swamy",
    "title": "PMP Certified Project Manager",
    "contact": {
        "email": "aishwaryaswamy14@gmail.com",
        "phone": "+918197915001",
        "linkedin": "https://www.linkedin.com/in/aishwarya-swamy-pmp%C2%AE-22308411b/"
    },
    "about": "PMP certified professional with 5 years of experience in project management, data analytics, and process automation across financial and technology domains. Adept at implementing Agile practices and automation tools to streamline operations and enhance productivity. Proven ability to lead end-to-end project lifecycles, optimize workflows, and deliver measurable efficiency gains. Skilled in Alteryx, Tableau, UiPath, Python, and stakeholder management. Expanding into the world of Generative AI and Large Language Models (LLMs). Gained hands-on knowledge of the transformer architecture, prompt engineering, and modern techniques like Retrieval Augmented Generation (RAG), LoRA fine-tuning, and scaling laws in AI. Committed to continuous improvement with multiple industry-recognized certifications and hands-on expertise in low-code/no-code platforms.",
    "skills": {
        "technical": [
            "Python",
            "Tableau",
            "SQL",
            "Alteryx",
            "UiPath",
            "Git",
            "VS Code",
            "Unqork",
            "Microsoft Visio",
            "Power BI",
            "Excel"
        ],
        "ai": [
            "TensorFlow",
            "PyTorch",
            "OpenAI",
            "Hugging Face",
            "Claude AI",
            "Jupyter",
            "NumPy",
            "Pandas",
            "Large Language Models",
            "RAG (Retrieval Augmented Generation)",
            "LoRA Fine-tuning",
            "Prompt Engineering",
            "Transformer Architecture"
        ],
        "pm": [
            "Agile Methodologies",
            "Jira",
            "Confluence",
            "Project Lifecycle Management",
            "Stakeholder Management",
            "Process Automation",
            "Workflow Optimization",
            "Trello"
        ]
    },
    "experience": [
        {
            "title": "Project Manager: Credit Risk Associate in Asset and Wealth Management",
            "company": "JPMorgan Chase & Co.",
            "date": "July 2024 - Present",
            "achievements": [
                "Streamlined daily operations by automating tasks like productivity tracking, reporting, and pricing exception management, saving up to 45 minutes per day",
                "Reduced month-end processing time by 30 minutes through automation of repetitive activities",
                "Enhanced process efficiency by setting up automated control check communications and improving dashboard reporting with Alteryx and Tableau",
                "Strengthened data visibility and reduced manual workload through optimized scorecard publication workflows",
                "Completed Unqork Bootcamp Certification, reflecting a strong commitment to mastering low-code/no-code development tools"
            ]
        },
        {
            "title": "Data Analytics",
            "company": "JPMorgan Chase & Co.",
            "date": "December 2023 - July 2024",
            "achievements": [
                "Automated EOD and Month-End checklists to improve process accuracy and compliance monitoring",
                "Delivered a dynamic checklist system that increased task visibility and enhanced operational control",
                "Created a UiPath-powered tracker to monitor team productivity and key performance metrics effectively",
                "Streamlined reporting workflows, reducing manual effort and improving data accuracy",
                "Enabled better decision-making through real-time performance insights and structured metric tracking"
            ]
        },
        {
            "title": "Process Improvement",
            "company": "JPMorgan Chase & Co.",
            "date": "April 2023 - November 2023",
            "achievements": [
                "Maintained and optimized 12 market-specific Alteryx workflows, reducing manual effort and boosting daily efficiency",
                "Successfully delivered a full-cycle MIS Reporting project using Alteryx, from initial design to final deployment",
                "Enhanced process documentation by creating detailed, entity-specific SOPs using Microsoft Visio for better operational clarity",
                "Partnered with cross-functional teams to automate MIS reporting, improving data analysis speed and accuracy",
                "Streamlined reporting operations, contributing to more efficient decision-making and improved stakeholder communication"
            ]
        },
        {
            "title": "Project Management",
            "company": "JPMorgan Chase & Co.",
            "date": "July 2022 - March 2023",
            "achievements": [
                "Developed and implemented four Alteryx automation workflows, significantly reducing manual workload and enhancing daily efficiency",
                "Created a dynamic metrics dashboard to track WoW, MoM, YoY, and QoQ trends, supporting deeper insights and strategic decision-making",
                "Contributed to team productivity by streamlining recurring tasks through process automation",
                "Gained practical automation experience by participating in a three-month UiPath workshop conducted by Intelligence Solutions",
                "Strengthened analytical capabilities by integrating data visualization and automation into regular performance reporting"
            ]
        },
        {
            "title": "Project Engineer",
            "company": "Wipro Technologies",
            "date": "July 2018 - April 2020",
            "achievements": [
                "Managed seamless code deployment, ensuring quality assurance and optimal client application performance",
                "Provided expert consulting support for client applications, enhancing overall user satisfaction",
                "Led the planning and execution of All Hands Meet sessions, focusing on team collaboration and engagement",
                "Actively contributed to organizing related events, strengthening internal communication across the organization",
                "Fostered a culture of transparent communication and continuous improvement through effective event management and leadership"
            ]
        }
    ],
    "projects": [
        {
            "title": "GenAI Email Management Dashboard",
            "description": "Built a GenAI web dashboard (Claude Code) simulating corporate email workflows for BFSI domain. Implemented LLM-driven email clustering & prioritization (subject bundling, unanswered count, urgency keywords). Developed interactive post-it card UI with configurable views and AI-based ranking logic. Delivered a scalable, user-centric solution leveraging NLP, GenAI APIs, and full-stack development.",
            "tags": [
                "Claude Code",
                "GenAI",
                "NLP",
                "Full-Stack",
                "LLM",
                "BFSI"
            ],
            "highlights": [
                "Subject bundling and unanswered count tracking",
                "Urgency keyword detection and prioritization",
                "Interactive post-it card UI with configurable views",
                "AI-based ranking logic using LLM",
                "Scalable architecture leveraging GenAI APIs",
                "Corporate email workflow simulation for BFSI domain"
            ]
        },
        {
            "title": "Automated Reporting Dashboard",
            "description": "Developed comprehensive Alteryx and Tableau solution for automated MIS reporting across 12 markets, significantly reducing manual effort and improving data accuracy.",
            "tags": [
                "Alteryx",
                "Tableau",
                "Automation",
                "MIS Reporting"
            ],
            "highlights": [
                "12 market-specific automated workflows",
                "Real-time performance metrics tracking",
                "WoW, MoM, YoY, QoQ trend analysis",
                "Improved decision-making through data visibility",
                "Full-cycle project delivery from design to deployment"
            ]
        },
        {
            "title": "RPA Productivity Tracker",
            "description": "Created UiPath-powered automation solution to monitor team productivity and key performance metrics, enabling better resource allocation and operational efficiency.",
            "tags": [
                "UiPath",
                "RPA",
                "Analytics",
                "Productivity"
            ],
            "highlights": [
                "Automated EOD and Month-End checklists",
                "Real-time productivity monitoring",
                "Enhanced task visibility and control",
                "Reduced manual tracking effort by 70%",
                "Key performance metrics tracking"
            ]
        },
        {
            "title": "Dynamic Metrics Dashboard",
            "description": "Created a comprehensive dashboard for tracking Week-over-Week, Month-over-Month, Year-over-Year, and Quarter-over-Quarter trends to support strategic decision-making.",
            "tags": [
                "Tableau",
                "Data Visualization",
                "Analytics"
            ],
            "highlights": [
                "Multi-dimensional trend analysis (WoW, MoM, YoY, QoQ)",
                "Interactive filtering and drill-down capabilities",
                "Real-time data updates",
                "Executive-level insights and reporting",
                "Strategic decision-making support"
            ]
        },
        {
            "title": "Process Compliance Automation",
            "description": "Implemented automated EOD and Month-End checklist systems to ensure process accuracy and compliance monitoring across operations.",
            "tags": [
                "UiPath",
                "Compliance",
                "Automation"
            ],
            "highlights": [
                "Dynamic checklist system implementation",
                "Increased task visibility by 85%",
                "Enhanced operational control",
                "Reduced compliance errors",
                "Process accuracy improvement"
            ]
        },
        {
            "title": "SOP Documentation Framework",
            "description": "Created detailed, entity-specific Standard Operating Procedures using Microsoft Visio to improve operational clarity and process consistency.",
            "tags": [
                "Visio",
                "Documentation",
                "Process Design"
            ],
            "highlights": [
                "Entity-specific process documentation",
                "Visual workflow diagrams",
                "Standardized procedures across teams",
                "Improved onboarding efficiency",
                "Enhanced operational clarity"
            ]
        }
    ],
    "education": [
        {
            "degree": "MBA",
            "institution": "Symbiosis Institute of Business Management (SIBM)",
            "highlights": [
                "Core Member, Admissions & IT Committee",
                "Core Member, SAAZ - The Music Club",
                "Member, CADP Analyst Committee, 2022"
            ]
        },
        {
            "degree": "B.E. (Bachelor of Engineering)",
            "institution": "Sapthagiri College of Engineering",
            "highlights": [
                "Engineering Foundation",
                "Technical Problem Solving",
                "Software Development"
            ]
        }
    ],
    "certifications": [
        {
            "name": "Project Management Professional (PMP)",
            "org": "Project Management Institute (PMI)",
            "year": "2025",
            "description": "Industry-recognized certification demonstrating expertise in leading and directing projects and teams, utilizing Agile, Predictive, and Hybrid approaches."
        },
        {
            "name": "Generative AI with LLMs",
            "org": "Deeplearning.AI",
            "year": "2025",
            "description": "Advanced certification covering transformer architecture, prompt engineering, fine-tuning techniques, and deployment of large language models."
        },
        {
            "name": "LLM Engineering: Master AI, Large Language Models & Agents",
            "org": "Ed Donner",
            "year": "2025",
            "description": "Comprehensive program on LLM engineering, including RAG (Retrieval Augmented Generation), LoRA fine-tuning, scaling laws in AI, and building AI agents for production systems."
        },
        {
            "name": "Black Belt Certification",
            "org": "Alteryx",
            "year": "2023",
            "description": "Expert-level certification demonstrating mastery of advanced Alteryx workflows, analytics, and automation solutions."
        },
        {
            "name": "Alteryx Designer Core Certification",
            "org": "Alteryx",
            "year": "2023",
            "description": "Foundation certification covering data blending, analytics, and workflow automation using Alteryx Designer platform."
        },
        {
            "name": "RPA Developer Foundation",
            "org": "UiPath",
            "year": "2023",
            "description": "Certification in robotic process automation fundamentals, including bot development, orchestration, and enterprise automation strategies."
        },
        {
            "name": "Bloomberg Market Concepts",
            "org": "Bloomberg",
            "year": "2021",
            "description": "Financial markets certification covering economic indicators, currencies, fixed income, and equity analysis using Bloomberg Terminal."
        },
        {
            "name": "Unqork Bootcamp Certification",
            "org": "Unqork",
            "year": "2024",
            "description": "Low-code/no-code platform certification demonstrating proficiency in building enterprise applications without traditional coding."
        }
    ],
    "leadership": [
        {
            "role": "Member, CADP Analyst Committee",
            "organization": "JPMorgan Chase & Co.",
            "year": "2022",
            "description": "Contributed to analyst development programs and committee initiatives"
        },
        {
            "role": "Core Member, Admissions & IT Committee",
            "organization": "SIBM",
            "description": "Led admissions processes and IT infrastructure initiatives"
        },
        {
            "role": "Core Member, SAAZ - The Music Club",
            "organization": "SIBM",
            "description": "Organized cultural events and music programs"
        }
    ],
    "languages": [
        {
            "language": "English",
            "proficiency": "Advanced (C1)"
        }
    ]
}

# Save to resume.json
with open('resume.json', 'w', encoding='utf-8') as f:
    json.dump(resume_data, f, indent=2, ensure_ascii=False)

print("Resume JSON created successfully!")
print(f"Total sections: {len(resume_data)}")
print(f"Skills: {sum(len(v) for v in resume_data['skills'].values())} items")
print(f"Experience: {len(resume_data['experience'])} positions")
print(f"Projects: {len(resume_data['projects'])} projects")
print(f"Certifications: {len(resume_data['certifications'])} certifications")
print(f"Education: {len(resume_data['education'])} degrees")
