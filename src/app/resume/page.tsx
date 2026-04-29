import React from "react";
import Link from "next/link";
import { projects, experience, skills } from "@/lib/data";

export const metadata = {
  title: "Resume — Himanshu Pandey",
  description:
    "Resume and professional summary — Data Analyst focused on visualization and storytelling.",
};

export default function ResumePage() {
  return (
    <section className="py-32">
      <div className="container px-4 mx-auto">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left column: summary + download */}
          <aside className="col-span-1">
            <div className="glass p-8 rounded-2xl border border-border/40">
              <h1 className="text-3xl font-bold mb-2">Himanshu Pandey</h1>
              <p className="text-muted-foreground mb-4">
                Data Analyst — Data Visualization & Analytics
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Data Analyst with experience building interactive dashboards and
                translating data into decision-ready insights. Proficient in
                Tableau, Excel, Python (Pandas), and KPI-driven reporting.
              </p>

              <div className="space-y-2 mb-4">
                <div className="text-xs uppercase tracking-widest font-black text-primary/70">
                  Contact
                </div>
                <div className="text-sm">1430user@gmail.com</div>
                <div className="text-sm">LinkedIn / GitHub / Tableau</div>
              </div>

              <a
                href="/HimanshuPandey_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 bg-primary text-primary-foreground rounded-2xl font-black uppercase tracking-widest"
              >
                Download PDF
              </a>
            </div>

            <div className="glass p-6 rounded-2xl border border-border/40 mt-6">
              <h3 className="text-sm uppercase tracking-widest font-black text-primary/70 mb-3">
                Skills
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <div className="text-xs font-bold">Tools</div>
                  <div className="text-sm text-muted-foreground">
                    Tableau, Power BI, Excel
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold">Languages</div>
                  <div className="text-sm text-muted-foreground">
                    Python (Pandas, NumPy), SQL
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold">Visualization</div>
                  <div className="text-sm text-muted-foreground">
                    Tableau, Matplotlib, Dashboarding, KPI design
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Right column: experience / projects / education */}
          <main className="col-span-2 space-y-6">
            <div className="glass p-8 rounded-2xl border border-border/40">
              <h2 className="text-2xl font-bold mb-4">
                Professional Experience & Projects
              </h2>

              {experience.map((item) => (
                <div key={item.company} className="mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold">{item.role}</h3>
                      <div className="text-sm text-muted-foreground">
                        {item.company}
                      </div>
                    </div>
                    <div className="text-xs uppercase tracking-widest font-black text-primary/70">
                      {item.duration}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    {item.description}
                  </p>
                </div>
              ))}

              <div className="mt-6">
                <h3 className="text-lg font-bold mb-3">Selected Projects</h3>
                {projects.map((p) => (
                  <div key={p.title} className="mb-4">
                    <div className="flex items-center justify-between">
                      <div className="font-bold">{p.title}</div>
                      <div>
                        <Link
                          href={p.projectLinks.tableau}
                          target="_blank"
                          className="text-sm text-primary underline mr-3"
                        >
                          View Dashboard
                        </Link>
                        <Link
                          href={p.projectLinks.github}
                          target="_blank"
                          className="text-sm text-primary underline"
                        >
                          View Code
                        </Link>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                      {p.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-2xl border border-border/40">
              <h2 className="text-2xl font-bold mb-4">Education</h2>
              <div>
                <div className="font-bold">
                  Bachelor of Technology — Computer Science
                </div>
                <div className="text-sm text-muted-foreground">
                  [University Name] — Graduation Year
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-border/40">
              <h3 className="text-lg font-bold mb-3">How to use this page</h3>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                <li>
                  Use the Download button to get a printable, ATS-friendly PDF.
                </li>
                <li>
                  Click 'View Dashboard' to open interactive Tableau demos for
                  each project.
                </li>
                <li>
                  Use the contact panel to reach out for analytics roles or
                  contract work.
                </li>
              </ul>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
