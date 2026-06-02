import { ProjectCardProps } from "@/components/ProjectCard";

export const projects: ProjectCardProps[] = [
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
