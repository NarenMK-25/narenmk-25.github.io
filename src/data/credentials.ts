type Credential = {
  provider: string;
  title: string;
  type:
    | "Leadership badge"
    | "Training badge"
    | "Course completion"
    | "Professional certification";
  image?: string;
  url?: string;
};
const courses = (
  provider: string,
  titles: string[],
  type: Credential["type"] = "Course completion",
): Credential[] => titles.map((title) => ({ provider, title, type }));
export const credentials: Credential[] = [
  {
    provider: "AWS",
    title: "AWS Student Builder Group Leader Badge",
    type: "Leadership badge",
  },
  ...courses(
    "AWS",
    [
      "AWS Educate Introduction to Cloud 101",
      ...[
        "Compute",
        "Storage",
        "Databases",
        "Networking",
        "Security",
        "Serverless",
        "Cloud Operations",
      ].map((t) => "Getting Started with " + t),
    ],
    "Training badge",
  ),
  ...courses(
    "Cisco Networking Academy",
    [
      "Introduction to Networks",
      "Switching, Routing, and Wireless Essentials",
      "Enterprise Networking, Security, and Automation",
    ].map((t) => "CCNA: " + t),
  ),
  ...courses(
    "Google Cloud",
    ["Engineer AI Agents with Agent Development Kit (ADK)"],
    "Training badge",
  ),
  ...courses(
    "MongoDB",
    [
      "MongoDB Basics for Students",
      "Building AI Agents with MongoDB",
      "Building AI-Powered Search with MongoDB Vector Search",
      "Building RAG Apps Using MongoDB",
      "Building AI Apps with MongoDB on AWS",
      "AI and Innovation: How MongoDB Enables a Resilient AI Strategy",
    ],
    "Training badge",
  ),
  ...courses("NPTEL", ["Digital Transformation and Technological Innovation"]),
];
