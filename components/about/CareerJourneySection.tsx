import type { ReactNode } from "react";
import Link from "next/link";

import { Icon, IconType } from "@/components/Icon";
import { CURRENT_STATUS } from "@/components/about/data";

const CURRENT_PRIORITY = [
  "Terraform",
  "Kubernetes",
  "Docker",
  "ClaudeCode",
  "Ollama",
  "AWS",
  "Azure",
  "GCP",
  "Python",
  "TypeScript",
  "Golang",
  "Linux",
];

const INTRO_PARAGRAPHS: ReactNode[] = [
  [
    "Welcome. I began my career over 20 years ago as a Software Engineer in Ukraine. Early on, I found myself drawn beyond application code to software architecture, infrastructure, and security. Many problems cannot be solved with code alone, they often stem from tooling, system design, or even organizational processes."
  ],
  [
    "This perspective shaped how I approach engineering: it is more effective to prevent issues than to react to them. Building resilient systems, establishing clear processes, and preparing for failure became core principles in my work."
  ],
  [
    "About six years ago, I transitioned into a DevOps and Platform Engineering role to focus fully on these areas. I found this path more aligned with my interests, allowing me to work at the intersection of infrastructure, developer experience, and system reliability."
  ]
];

export function CareerJourneySection() {
  return (
    <>
      <CareerJournalSection />
      <CurrentStatusSection />
    </>
  );
}

export function CareerJournalSection() {
  return (
    <section className="home-section home-journal">
      <h2>My Career Journey</h2>
      {INTRO_PARAGRAPHS.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  );
}

export function CurrentStatusSection() {
  return (
    <section className="home-section">
      <h3>Current Status</h3>
      <p>🔭 My current focuses:</p>
      <div className="home-tech-row" style={{ justifyContent: "flex-start" }}>
        {CURRENT_PRIORITY.map((name) => (
          <Icon key={name} name={name} type={IconType.Tech} />
        ))}
      </div>
      <ul>
        {CURRENT_STATUS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>
        Enjoy cultures across the world as a human, love the technologies
        as a geek.
      </h3>
    </section>
  );
}
