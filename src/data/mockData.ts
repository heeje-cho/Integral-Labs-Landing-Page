export const siteTitle = "Integral Labs";

export const navLinks = [
  { label: "The Problem", href: "/#problem" },
  { label: "The Solution", href: "/#solution" },
];

export const hero = {
  headline: "The AI brain for every laboratory.",
  description:
    "Integral Labs builds AI orchestration software that connects, coordinates, and optimizes every instrument in your lab — starting with the liquid handlers sitting idle because no one can program them.",
  imageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBZN3-qQGkXJw2flBoUwiw70Kn7CQGb0-Pf0HFIO8y_EOD9XChX-Rol1iedGUJJTcQQqGx6Q3ALFzYmBdazlWuAAUDHVa5Nj0g8dvhutpia74sDJrKhszwD5Mhm7Ka6-0Av2W7ESvNrZ6sx7iKqO3KEMIFJTSr5TmDkGsP3wwpX6nMNNK2cCBND5AC6zlAs98YBSz-k87jKLG62jtSTg02kN2cPorazfRhTE-tGhoy92QVvb17fY9nHfGlncFnOLKHEO_3BRKvaXsIu",
  imageAlt:
    "Close-up of a high-precision robotic liquid handler tip moving over a multi-well plate in a sterile, bright clinical laboratory",
};

export const problemSection = {
  sectionTitle: "The world's labs have no brain.",
  mainCard: {
    title: "Hardware siloes are killing progress.",
    paragraphs: [
      "The average lab runs 10–20 instruments from 5+ vendors. None of them talk to each other.",
      "Labs spend $410K–$550K per year on the human glue holding this together — automation engineers who write custom scripts in proprietary languages that nobody else can read, debug, or maintain.",
    ],
    footerIcon: "terminal",
    footerLabel: "Manual Scripting Dependency",
  },
  statCard: {
    value: "5:1",
    label:
      "Ratio of open automation engineer positions to qualified candidates",
  },
  labImageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCDxE61KHku1CqXVSuc67RZbDDjNRDXqAivdnyQmqcBWa390GA57MWJ9AZTpztso0OMQqhwl-P-LtYKGAykdKIQ888Xn60rIYp88rwvi9As6aWC0uClrkS1R9iNYBc2N3Drj22sGZPhMhAVGYyK4h1pWAO8YCf8U9fbT9-Qaf9NggOOOGk-_7Zc0Ub3AHjKmwXRcYk9bGV4P2JkzdMt-DHyHBRIImvc3Zo1RrKYjoPqnMEeEApHhkERZzIqzaX0AFfnggrlX1rDHAVu",
  labImageAlt:
    "Abstract macro shot of glass laboratory beakers with sharp reflections and deep shadows, clinical aesthetic",
  infoCards: [
    {
      icon: "person_off",
      title: "Talent Drain",
      description:
        "The people who keep labs running are disappearing, and there is no replacement pipeline.",
    },
    {
      icon: "hub",
      title: "Fragmented Operations",
      description:
        "Disconnected systems lead to data fragmentation and human error in sample transfer across 5+ proprietary vendors.",
    },
  ],
};

export const solutionSection = {
  sectionTitle: "One intelligence layer across all your instruments.",
  description:
    "Integral Labs is an AI orchestration layer that sits on top of your existing lab equipment. Describe what you want in plain English. The system plans, generates validated code, and coordinates execution across instruments — regardless of vendor.",
  features: [
    {
      title: "Instrument-agnostic",
      description:
        "Hamilton, Tecan, Beckman, Opentrons. One interface, every platform.",
    },
    {
      title: "Natural language to validated code",
      description:
        "Go from 'Set up a 10-point serial dilution on my Hamilton STAR' to deployable, validated protocol in seconds — not weeks.",
    },
    {
      title: "Context-aware intelligence",
      description:
        "The system learns from every protocol it generates, every instrument doc it ingests, and every workflow it optimizes.",
    },
  ],
  sequenceReader: {
    headerLabel: "Live Orchestration Stream",
    version: "v0.0.1-beta",
    lines: [
      { time: "01:42", text: "INITIATING PROTOCOL: LIG_0942", highlight: true },
      { time: "01:43", text: "CONNECTING TO HAMILTON_STAR_V2... SUCCESS", highlight: false },
      { time: "01:43", text: "AI AGENT: OPTIMIZING ASPIRATION SPEED BASED ON VISCOSITY DATA", highlight: false },
    ],
    progressPercent: 66,
    quote:
      '"The AI autonomously adjusted the pipetting pressure after detecting a change in ambient humidity, preventing 12% potential sample loss."',
  },
};

export const ctaSection = {
  headline: "Ready to unlock your lab?",
  description:
    "Request to use Integral Labs to orchestrate the future of clinical laboratories.",
  buttonText: "Get in touch",
};

export const footer = {
  companyName: "Integral Labs",
  copyright: "Integral Labs © 2026",
};
