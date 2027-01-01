import { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
  {
    projectDemoImage: "/projects/bloodvector.jpg",
    projectTitle: "BloodVector",
    projectDescription:
      "A local vector database that lets AI agents remember past conversations across sessions. I built the storage engine and search index in Blood and exposed them through a Python API.",
    projectTags: [
      { name: "Blood", icon: "IconCode" },
      { name: "Python", icon: "IconBrandPython" },
      { name: "Vector Search", icon: "IconDatabase" },
      { name: "HNSW", icon: "IconNetwork" },
    ],
    liveLink: "https://pypi.org/project/bloodvector/",
    liveLinkLabel: "View on PyPI",
    repoLink: "https://github.com/abhinab1751/BloodVector",
  },
  {
    projectDemoImage: "/projects/mediflow-booking.jpg",
    projectTitle: "MediFlow AI",
    projectDescription:
      "A hospital workflow demo where AI agents draft discharge letters and reports from simulated patient records. The system checks each draft against the record and flags it for doctor review.",
    projectTags: [
      { name: "Python", icon: "IconBrandPython" },
      { name: "FastAPI", icon: "IconCode" },
      { name: "LangGraph", icon: "IconWorkflow" },
      { name: "PostgreSQL", icon: "IconDatabase" },
      { name: "React", icon: "IconBrandReact" },
    ],
    repoLink: "https://github.com/abhinab1751/mediflow-ai",
  },
  {
    projectDemoImage: "/projects/landing.jpg",
    projectTitle: "Quant AI System",
    projectDescription:
      "Quant AI System — repository for quantitative trading and AI tools.",
    projectTags: [
      { name: "Next.js", icon: "IconBrandNextjs" },
      { name: "React", icon: "IconBrandReact" },
      { name: "TypeScript", icon: "IconBrandTypescript" },
      { name: "Tailwind CSS", icon: "IconBrandTailwind" },
      { name: "React Flow", icon: "IconWorkflow" },
      { name: "Zustand", icon: "IconDatabase" },
      { name: "Python", icon: "IconBrandPython" },
      { name: "AI/ML", icon: "IconCpu" },
      { name: "Docker", icon: "IconBrandDocker" },
      { name: "PostgreSQL", icon: "IconDatabase" },
    ],
    repoLink: "https://github.com/abhinab1751/quant-ai-system",
  },
];
