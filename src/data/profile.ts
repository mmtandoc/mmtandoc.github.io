export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectImage = {
    src: string;
    alt: string;
    caption?: string;
};

export type ProjectSection = {
    heading: string;
    content: string;
};

export type ProjectContext = {
    label: string;
    organization?: string;
};

export type LabeledItems = {
    label: string;
    items: string[];
};

export type Project = {
    slug: string;
    title: string;
    subtitle?: string;
    description: string;
    context: ProjectContext;
    stack: string[];
    stackGroups?: LabeledItems[];
    role?: string;
    status?: string;
    period?: string;
    image?: ProjectImage;
    screenshots?: ProjectImage[];
    links?: ProjectLink[];
    sections?: ProjectSection[];
    featured?: boolean;
};

export const formatProjectContext = (context: ProjectContext) =>
    [context.label, context.organization].filter(Boolean).join(" · ");

export type Experience = {
    role: string;
    company: string;
    location?: string;
    period: string;
    summary?: string;
    highlights: string[];
    stack?: string[];
};

export const profile = {
    name: "Michael M. Tandoc",
    title: "Software Developer",
    location: "Milton, ON",
    email: "m.mc.tandoc@gmail.com",
    github: "https://github.com/mmtandoc",
    linkedin: "https://linkedin.com/in/mmtandoc",
    summary: "Software developer building web and desktop applications with React and TypeScript, including domain-driven features and data-intensive workflows.",
    about: "I build practical software for complex workflows, with experience across desktop applications, full-stack web apps, internal tools, and stakeholder-driven product development. My recent work focuses on React, TypeScript, Electron, Next.js, and reliable data-heavy application workflows.",
    skills: ["TypeScript", "JavaScript", "React", "Next.js", "Electron", "Node.js", "PostgreSQL", "Python", "PHP", "Git"],
    skillGroups: [
        {
            label: "Languages",
            items: ["TypeScript", "JavaScript", "HTML", "CSS", "Python", "PHP", "SQL"],
        },
        {
            label: "Frontend",
            items: ["React", "Next.js", "Electron", "TailwindCSS", "Responsive UI"],
        },
        {
            label: "Backend & Data",
            items: ["Node.js", "PostgreSQL", "REST APIs", "Prisma"],
        },
        {
            label: "Testing & Tools",
            items: ["Vitest", "Jest", "React Testing Library", "Git", "npm", "Figma"],
        },
    ] as LabeledItems[],
    projects: [
        {
            slug: "dwater",
            title: "DWater",
            subtitle: "Desktop planning and pump-cost optimization for mine dewatering",
            description: "A Windows desktop application that turns pit geometry and staged water-level targets into dewatering rates, ranked pump configurations, and cost estimates.",
            context: {
                label: "Startup project",
                organization: "Datum Solutions",
            },
            stack: ["Electron", "React", "TypeScript", "Python"],
            stackGroups: [
                {
                    label: "Desktop Application",
                    items: ["Electron", "React", "TypeScript", "Tailwind CSS"],
                },
                {
                    label: "Engineering Computation",
                    items: ["GLPK.js", "Python", "ezdxf", "PyMeshLab", "Trimesh", "NumPy", "SciPy"],
                },
                {
                    label: "Data & Visualization",
                    items: ["SQLite", "Zod", "Three.js", "Visx"],
                },
                {
                    label: "Testing & Packaging",
                    items: ["Vitest", "React Testing Library", "PyInstaller", "Electron Builder"],
                },
            ],
            role: "Sole full-stack developer / technical lead",
            status: "Developed through stakeholder testing and feedback",
            period: "May 2024 – August 2026",
            image: {
                src: "/projects/dwater/home-overview.png",
                alt: "DWater home page with project, pit, and plan lists beside a plan preview",
                caption: "Projects organize pits and planning scenarios, with a preview of imported geometry, staged targets, and projected water levels.",
            },
            screenshots: [
                {
                    src: "/projects/dwater/dewatering-plan.png",
                    alt: "DWater dewatering plan screen with stage constraints and projected water height and volume charts",
                    caption: "Staged dates and target water levels produce required dewatering rates and projected height and volume curves.",
                },
                {
                    src: "/projects/dwater/pump-cost-optimizer.png",
                    alt: "DWater pump cost optimizer showing supplier filters and ranked pump configurations",
                    caption: "Pump configurations are ranked by capacity and monthly cost for each stage, with supplier and energy-price controls.",
                },
                {
                    src: "/projects/dwater/cost-overview.png",
                    alt: "DWater cost overview showing per-stage pump and pipe costs and the total plan cost",
                    caption: "Selected configurations roll into stage-level pump, piping, contingency, and total plan costs.",
                },
            ],
            sections: [
                {
                    heading: "Overview",
                    content: "DWater replaces a spreadsheet-based mine dewatering workflow with a structured Windows desktop application. It connects imported pit geometry, staged water-level targets, rainfall estimates, pump selection, and cost analysis so users can move from planning inputs to a practical dewatering plan in one system.",
                },
                {
                    heading: "My Role",
                    content: "I built DWater from the ground up as the startup's sole full-stack developer and technical lead. I worked directly with a mining engineer and business stakeholder, turning informal calculation notes, spreadsheet formulas, demonstrations, and iterative feedback into the application architecture and product workflow.",
                },
                {
                    heading: "Core Workflow",
                    content: `- Import DXF pit geometry and generate the height-volume relationship used by the planning calculations.
- Define staged target dates and water levels, then calculate required dewatering rates with rainfall and pit-capacity constraints.
- Compare pump configurations by flow capacity, hydraulic head, supplier, and rental and operating costs.
- Carry selected configurations into a stage-by-stage cost overview and a printable plan report.`,
                },
                {
                    heading: "Engineering Highlights",
                    content: `- Separated the Electron renderer, main process, and Python geometry processor, keeping the UI responsive while long-running DXF work reported progress through IPC.
- Kept saved projects compatible as the data model evolved by pairing Zod validation with versioned schema migrations.
- Cached historical rainfall data in SQLite so repeated calculations and on-site workflows could continue without a network connection.
- Built structured error handling across Electron's IPC boundary so users received actionable messages while diagnostic details remained available for debugging.
- Reworked pump selection from a custom combinatorial search into an integer linear programming model using GLPK.js, expressing flow, head, supplier, on-site equipment, and pump-count requirements as explicit constraints.
- Added unit, regression, and component coverage with Vitest and React Testing Library.`,
                },
            ],
            featured: true,
        },
        {
            slug: "compounding-helper",
            title: "Compounding Helper",
            subtitle: "Web app for non-sterile pharmacy compounding documentation",
            description: "A web application for managing pharmacy compounding documentation, including ingredients, safety data, risk assessments, and preparation instructions.",
            context: {
                label: "Personal project",
            },
            stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase", "Prisma"],
            stackGroups: [
                {
                    label: "Application",
                    items: ["Next.js", "React", "TypeScript", "SCSS"],
                },
                {
                    label: "Data & Persistence",
                    items: ["PostgreSQL", "Supabase", "Prisma"],
                },
                {
                    label: "Identity & Access",
                    items: ["Supabase Auth", "CASL"],
                },
                {
                    label: "Forms & Validation",
                    items: ["React Hook Form", "Zod"],
                },
                {
                    label: "Testing",
                    items: ["Jest"],
                },
            ],
            role: "Full-stack developer",
            status: "Public GitHub repository; live deployment status may vary",
            period: "July 2022 – March 2024",
            image: {
                src: "/projects/compounding-helper/compounds-list.png",
                alt: "Searchable list of compounds with linked risk assessments and preparation records",
                caption: "Compounds, ingredients, risk assessments, and preparation records can be viewed from a single searchable list.",
            },
            screenshots: [
                {
                    src: "/projects/compounding-helper/new-risk-assessment.png",
                    alt: "New risk assessment form for a compounded medication",
                    caption: "Risk assessments combine ingredient details, safety information, and preparation-specific questions.",
                },
                {
                    src: "/projects/compounding-helper/new-mfr.png",
                    alt: "New master formulation record form",
                    caption: "Master Formulation Records reuse information from the selected compound and risk assessment.",
                },
                {
                    src: "/projects/compounding-helper/sds-summaries.png",
                    alt: "Safety Data Sheet summaries table",
                    caption: "Safety Data Sheet summaries are stored as searchable records linked to products, vendors, chemicals, and revision dates.",
                },
            ],
            links: [
                {
                    label: "GitHub",
                    href: "https://github.com/mmtandoc/compounding-helper",
                },
                {
                    label: "Live Site",
                    href: "https://compounding-helper.vercel.app",
                },
            ],
            sections: [
                {
                    heading: "Overview",
                    content: "Compounding Helper is a web application for managing documentation used when pharmacies prepare customized, non-sterile medications. It brings ingredient information, safety data, risk assessments, and preparation instructions into one system so related records can be reused instead of maintained across separate files.",
                },
                {
                    heading: "Main Workflow",
                    content: "The application supports workflows for managing ingredients, products, vendors, safety hazards, compounded medications, risk assessments, preparation instructions, and staff access across separate pharmacies.",
                },
                {
                    heading: "Shared and Pharmacy-Specific Data",
                    content: "Common reference records, such as chemicals, products, vendors, and Safety Data Sheet summaries, can be maintained centrally and reused across pharmacies. Individual pharmacies can also create their own local records when required information is not available globally.",
                },
                {
                    heading: "Implementation",
                    content: `- Built a database-backed Next.js application using React, TypeScript, PostgreSQL on Supabase, Prisma, and SCSS.
- Implemented authentication with Supabase Auth and authorization rules with CASL for shared versus pharmacy-specific records.
- Used React Hook Form and Zod for structured forms and validation across documentation workflows.
- Modeled linked pharmacy documentation data, including compounds, ingredients, chemicals, vendors, Safety Data Sheets, risk assessments, and Master Formulation Records.
- Added Jest testing for application logic and workflow reliability.`,
                },
                {
                    heading: "Referenced Guidance",
                    content: "The project referenced pharmacy and safety documentation guidance including NAPRA non-sterile compounding guidance, the NIOSH hazardous drugs list, and the Globally Harmonized System for chemical classification and labelling.",
                },
            ],
            featured: true,
        },
    ] as Project[],
    experience: [
        {
            role: "Full-Stack Developer / Technical Lead",
            company: "Datum Solutions",
            location: "Remote",
            period: "May 2024 – August 2026",
            summary: "Sole full-stack developer for DWater, an Electron desktop application for mine site planning and dewatering workflows.",
            highlights: [
                "Built DWater as an Electron desktop application using React, TypeScript, and Python.",
                "Designed the application architecture, core workflows, and versioned JSON data model with validation and error handling.",
                "Integrated a Python processing component for heavy calculations and background computation.",
                "Implemented automated unit and regression tests with Vitest for calculation logic and data migrations.",
                "Collaborated with a mining engineer and non-technical stakeholders through regular demos and feedback.",
            ],
            stack: ["Electron", "React", "TypeScript", "TailwindCSS", "Python", "PyInstaller", "Vitest"],
        },
        {
            role: "Software Developer, Co-op",
            company: "Environment and Climate Change Canada",
            location: "North York, ON",
            period: "May 2019 – August 2020",
            summary: "Built and maintained internal PHP tools used to test WeatherCAN backend API responses across environments.",
            highlights: [
                "Built and maintained an internal PHP web tool for testing the backend API of the WeatherCAN mobile app.",
                "Added features for expected-value checks, development/production response comparison, and structured manual queries.",
                "Helped developers and testers catch unintended API changes before release.",
            ],
            stack: ["PHP", "HTML", "CSS", "JavaScript", "API testing", "Internal tooling"],
        },
    ] as Experience[],
};
