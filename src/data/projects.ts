export type Project = {
  title: string;
  category: string;
  filters: string[];
  summary: string;
  problem: string;
  work: string;
  stack: string;
  github?: string;
  demo?: string;
  article?: string;
};
export const projects: Project[] = [
  {
    article:
      "https://builder.aws.com/project/3MosowR8iDiR9aY2jmxjdkkY4gv/your-logs-are-the-leak-a-well-architected-review-of-pii-in-cloudwatch-logs",
    title: "Your Logs Are the Leak",
    category: "AWS Cloud Security",
    filters: ["Cloud", "Security"],
    summary: "An AWS Well-Architected Review of a support-ticket API.",
    problem:
      "Support requests exposed personally identifiable information in logs.",
    work: "I applied logging controls at the source, configured CloudWatch data protection policies and limited log retention. I compared the results using 50 identical requests before and after remediation.",
    stack: "AWS, CloudWatch",
    github: "https://github.com/NarenMK-25/-logs-are-the-leak",
  },
  {
    title: "VentBot",
    category: "Serverless AI Application",
    filters: ["AI", "Cloud"],
    summary: "A conversational app for employees having a stressful workday.",
    problem: "Give employees a place to talk through a difficult day at work.",
    work: "I connected the JavaScript frontend to a serverless backend using Lambda, DynamoDB and the Gemini API.",
    stack: "AWS Lambda, Amazon DynamoDB, Gemini API, JavaScript, Netlify",
  },
  {
    title: "CreativeTruth AI",
    category: "Artificial Intelligence",
    filters: ["AI"],
    summary: "AI-assisted evaluation of marketing creatives.",
    problem: "Does an image fit the marketing message?",
    work: "I worked on image relevance analysis as part of the creative evaluation application.",
    stack: "Flask, HTML, JavaScript, Tailwind CSS",
    github: "https://github.com/NarenMK-25/CreativeTruth-AI",
  },
  {
    title: "Cloud-Native Monitoring and Auto-Healing System",
    category: "Cloud Computing and DevOps",
    filters: ["DevOps", "Cloud"],
    summary: "Monitoring and recovery for containerized cloud applications.",
    problem:
      "How can a cloud application detect a failure and recover automatically?",
    work: "I explored container monitoring and automated recovery on AWS using Docker, Prometheus and Grafana.",
    stack: "Amazon EC2, Docker, Amazon ECR, Prometheus, Grafana",
  },
  {
    title: "Multi-Agent Construction Resource Negotiation",
    category: "Agentic AI",
    filters: ["AI"],
    summary: "An AI application for negotiating construction resources.",
    problem:
      "Connect a deployed frontend to a multi-agent negotiation workflow.",
    work: "During my Infosys Springboard internship I developed backend endpoints in FastAPI and integrated the Gemini API.",
    stack: "FastAPI, Gemini API, AI agents",
  },
];
