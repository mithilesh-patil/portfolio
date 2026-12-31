export const profile = {
  name: "Mithilesh Patil",
  fullName: "Mithilesh Narendra Patil",
  role: "Frontend Developer",
  domains: ["Logistics.", "CRM & Sales.", "Banking.", "Healthcare."],
  email: "mithileshp080@gmail.com",
  phone: "+91 9925147151",
  // LinkedIn -> apni profile kholo -> browser address bar se URL copy karke yaha paste karo
  linkedin: "https://www.linkedin.com/in/mithilesh-patil28/",
  github: "https://github.com/mithilesh-patil",
  whatsapp: "https://wa.me/919925147151?text=Hi%20Mithilesh%2C%20I%20saw%20your%20portfolio!",
  location: "Surat, Gujarat",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Surat%2C%20Gujarat",
  // Contact form key comes from .env (NEXT_PUBLIC_WEB3FORMS_KEY). Empty -> form opens the mail app.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  resume: "/Mithilesh_Patil_Resume.pdf?v=6",
  photo: "/photo.jpg",
  // square head-and-shoulders crop for small avatars
  avatar: "/avatar.jpg",
  summary:
    "Frontend Developer with 1+ year of professional experience building enterprise-grade ReactJS admin panels at DCPL Technology across CRM, logistics, banking and healthcare. I care about clean component architecture, airtight RBAC, multi-step business workflows and fast in-browser PDF / Excel reports.",
};

export const glance = [
  { icon: "briefcase", title: "DCPL Technology", text: "Frontend Developer · Sep 2025 – Dec 2026" },
  { icon: "layers", title: "4 Admin Panels", text: "Built and shipped to production" },
  { icon: "grid", title: "4 Industries", text: "Logistics · CRM · Banking · Healthcare" },
  { icon: "book", title: "B.Tech — IT", text: "CGPIT, Bardoli · Class of 2023" },
];

export const services = [
  {
    icon: "layout",
    title: "Enterprise Admin Panels",
    text: "Four production panels shipped across logistics, CRM, banking and healthcare — from login to reports.",
    tag: "Harson · CRM · BKN · Clinic",
  },
  {
    icon: "shield",
    title: "RBAC & Access Control",
    text: "Feature-level permissions for every user role, keeping sensitive business data strictly private.",
    tag: "Roles · Permissions · Sessions",
  },
  {
    icon: "file",
    title: "Quotation & Document Engines",
    text: "Multi-version quotations with auto tax calculation, plus instant PDF invoices and banking proformas.",
    tag: "PDF · Versioning · Tax logic",
  },
  {
    icon: "table",
    title: "Smart Data Tables",
    text: "Persistent search filters, sorting, pagination and one-click Excel export across every module.",
    tag: "Filters · Pagination · Excel",
  },
  {
    icon: "chart",
    title: "Dashboards & Analytics",
    text: "Interactive dashboards giving branch managers real-time insight into sales and payments.",
    tag: "Charts · KPIs · Real-time",
  },
  {
    icon: "calendar",
    title: "Scheduling & Workflows",
    text: "Drag-and-drop appointment calendars, multi-step job flows and automated email / SMS reminders.",
    tag: "Calendar · Automation",
  },
];

export const skills = {
  Frontend: ["ReactJS", "NextJS", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux Toolkit"],
  "Tools & Practices": [
    "Git",
    "REST APIs",
    "Axios",
    "Formik / Yup",
    "RBAC",
    "PDF Reports",
    "Excel Export",
    "Agile / Scrum",
  ],
};

export const projects = [
  {
    title: "Harson Exim Admin Panel",
    image: "/projects/harson.webp",
    domain: "Logistics",
    blurb: "End-to-end freight & clearing job management for a logistics business.",
    points: [
      "Freight & Clearing Job Management with multi-step workflows, booking management and real-time document tracking.",
      "DGFT licensing module (IEC, RCMC, EPCG) and a Clearing Tools suite — Ground Rent, Polar List, Daily Status Report, Job Estimates and GST / IEC checks.",
      "Document management with in-browser PDF tools, OCR field extraction, PDF / Excel exports and automated email reports.",
      "Quotation Management module with dynamic filtering, version control and instant Excel report generation.",
      "Custom data tables with persistent search filters, sorting and pagination across modules.",
      "Secure RBAC with precise feature-level permissions for every user role.",
      "Scalable global state with persistent sessions and seamless API integration.",
    ],
    tags: ["React", "RBAC", "OCR", "PDF / Excel", "Global State"],
  },
  {
    title: "CRM Admin Panel",
    image: "/projects/crm.webp",
    domain: "Sales / CRM",
    blurb: "One place for leads, contacts and complex sales workflows.",
    points: [
      "Centralised leads, contacts and multi-stage sales workflows to streamline team operations.",
      "Quotation engine with multi-version revision history, automated tax calculations and instant PDF generation.",
      "High-performance data tables with persistent filters, sorting and pagination.",
      "Role-based access control ensuring strict data privacy.",
    ],
    tags: ["React", "PDF Engine", "Tax Logic", "RBAC", "Bootstrap"],
  },
  {
    title: "BKN Admin Panel",
    image: "/projects/bkn.webp",
    domain: "Banking / Enterprise",
    blurb: "Enterprise portal for purchase orders, sales and multi-branch operations.",
    points: [
      "Manages purchase orders, sales and multi-branch business operations at scale.",
      "In-browser document generation engine for banking proformas, invoices and reports.",
      "Interactive analytics dashboards giving branch managers real-time sales & payment insights.",
      "Rich-text editing tools embedded in admin workflows for communication and configuration.",
    ],
    tags: ["React", "Dashboards", "Doc Generation", "CKEditor", "Analytics"],
  },
  {
    title: "Appointment Admin Panel",
    image: "/projects/appointment.webp",
    domain: "Healthcare",
    blurb: "Clinic scheduling platform for doctors, patients and treatments.",
    points: [
      "High-performance scheduling platform managing doctors, patients and treatments.",
      "Real-time interactive calendar with drag-and-drop appointment booking.",
      "Automated follow-up workflows with customizable email / SMS reminders to reduce no-shows.",
      "Dynamic patient forms wired to centralised state for instant, secure sync.",
    ],
    tags: ["React", "FullCalendar", "Drag & Drop", "Automation", "Forms"],
  },
  // Projects with a `live` URL are public websites (not DCPL work): the card links to the
  // live site, and they are left out of the DCPL "Products delivered" list.
  {
    title: "GlamHuman Home Salon",
    image: "/projects/glamhuman.webp",
    live: "https://glamhuman.vercel.app",
    domain: "Beauty / Booking",
    blurb: "Home-salon booking website for certified beauticians across Surat.",
    points: [
      "Multi-step booking form with custom date & time pickers, multi-service selection and progress tracking.",
      "Booking API that emails the salon, logs every booking to Google Sheets and sends a WhatsApp confirmation.",
      "Weekly offers picked automatically from the price list every Monday, shown as banner, slider and popup.",
      "Rate-limited, validated bookings with auto-generated booking references.",
      "Local SEO: structured data, sitemap, dynamic Open Graph image and a swipeable photo gallery.",
    ],
    tags: ["Next.js", "Booking API", "Nodemailer", "Google Sheets", "SEO"],
  },
  {
    title: "Shiv Shakti Pan Center",
    image: "/projects/shivshakti.webp",
    live: "https://shiv-shakti-pan-center.vercel.app",
    domain: "Local Business",
    blurb: "Bilingual website for a pan shop in Navagam, Surat — running since 1986.",
    points: [
      "Gujarati-first site with a one-tap Hinglish toggle, remembered without any language flash on load.",
      "Interactive \"Paan Studio\" to build your own paan — pick the leaf and style and watch it come together.",
      "Full menu for paan, mava, sopari, cold drinks and shop essentials, with combos and image sliders.",
      "Live open / closed status from shop hours, plus canvas particle effects and scroll animations.",
      "Local-business structured data, FAQ schema and Google Maps for search visibility.",
    ],
    tags: ["Next.js", "Framer Motion", "Bilingual", "Canvas", "Local SEO"],
  },
];

export const experience = [
  {
    role: "Frontend Developer (React.js)",
    company: "DCPL Technology Private Limited",
    place: "Surat, Gujarat",
    period: "Sep 2025 — Dec 2026",
    type: "Full-time",
    summary:
      "Built enterprise-grade admin panels end-to-end for clients in logistics, sales, banking and healthcare — owning UI architecture, API integration, access control and document generation.",
    highlights: [
      "Delivered 4 production admin panels across logistics, CRM, banking and healthcare domains.",
      "Designed a reusable RBAC system with feature-level permissions shared across products.",
      "Built a DGFT licensing module and Clearing Tools suite with OCR field extraction, in-browser PDF tools and automated email reports.",
      "Built custom data tables with persistent search filters, sorting and pagination used in every module.",
      "Engineered quotation engines with multi-version history, automated tax calculation and PDF / Excel output.",
      "Created an in-browser document engine for banking proformas, invoices and reports.",
      "Architected global state management with persistent sessions and clean REST API integration.",
      "Developed a drag-and-drop appointment calendar with automated email / SMS follow-ups.",
      "Integrated analytics dashboards and rich-text editors into day-to-day admin workflows.",
    ],
    stack: ["ReactJS", "NextJS", "JavaScript ES6+", "Redux Toolkit", "Axios", "Formik / Yup", "FullCalendar", "CKEditor", "Tailwind CSS", "Bootstrap", "Git", "Agile / Scrum"],
  },
];

export const education = {
  degree: "Bachelor of Technology",
  field: "Information Technology",
  school: "Chhotubhai Gopalbhai Patel Institute of Technology",
  city: "Bardoli, Surat",
  year: "Graduated June 2023",
};

export const languages = ["English", "Hindi", "Gujarati", "Marathi"];
