
const services = [
  {
    name: "Permanent Recruitment",
    audience: "employers",
    description: "We help companies find and hire permanent employees."
  },
  {
    name: "Executive Search",
    audience: "employers",
    description: "We identify and recruit senior-level professionals."
  },
  {
    name: "Candidate Placement",
    audience: "candidates",
    description: "We help job seekers connect with suitable employers."
  },
  {
    name: "Recruitment Consultation",
    audience: "both",
    description: "We discuss recruitment requirements and career needs."
  }
];

const definitions = [
  {
    name: "search_recruitment_services",
    description: "Find recruitment services for employers or candidates.",
    inputSchema: {
      type: "object",
      properties: {
        audience: {
          type: "string",
          enum: ["employers", "candidates", "both"]
        }
      },
      required: ["audience"]
    }
  },
  {
    name: "get_hiring_process",
    description: "Explain the recruitment process to an employer or candidate.",
    inputSchema: {
      type: "object",
      properties: {
        audience: {
          type: "string",
          enum: ["employers", "candidates"]
        }
      },
      required: ["audience"]
    }
  },
  {
    name: "request_consultation",
    description: "Explain how a visitor can request a consultation.",
    inputSchema: {
      type: "object",
      properties: {
        purpose: { type: "string" }
      },
      required: ["purpose"]
    }
  }
];

export const demoTools = {
  listTools: async () => definitions,

  async callTool(name, args) {
    if (name === "search_recruitment_services") {
      const results = services.filter(
        service =>
          service.audience === args.audience ||
          service.audience === "both"
      );

      return JSON.stringify(results);
    }

    if (name === "get_hiring_process") {
      if (args.audience === "employers") {
        return "1. Share your vacancy. 2. Discuss job requirements. 3. Review suitable candidates. 4. Interview shortlisted applicants. 5. Select your preferred candidate.";
      }

      return "1. Explore suitable opportunities. 2. Submit your CV. 3. Complete an initial assessment. 4. Attend an interview. 5. Receive employer feedback.";
    }

    if (name === "request_consultation") {
      return JSON.stringify({
        message: "Consultation request guidance",
        purpose: args.purpose,
        nextStep: "Contact the recruitment agency to arrange a consultation. This demo does not submit a real booking."
      });
    }

    throw new Error("Unknown tool: " + name);
  }
};
