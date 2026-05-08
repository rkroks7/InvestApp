"use client";

import { PageTitle } from "@/components/containers";
import { Heading } from "@/components/ui";

type EthosItem = { title: string; body: string };

const ETHOS: EthosItem[] = [
  {
    title: "Learning First",
    body:
      "This project focuses on understanding how private market platforms work, including portfolio tracking, analytics, and user interactions.",
  },
  {
    title: "Practical Experience",
    body:
      "We built this application to gain hands-on experience in full-stack development, integrating frontend, backend, and database systems.",
  },
  {
    title: "Real-world Simulation",
    body:
      "The platform simulates real investment workflows like portfolio management, analytics, and sell requests to mirror actual trading systems.",
  },
  {
    title: "Continuous Improvement",
    body:
      "We aim to improve this project by adding more realistic features like real-time data, charts, and backend-based user portfolios.",
  },
];

export default function About() {
  return (
    <>
      <PageTitle
        heading="About This Project"
        description="This is a college project built to simulate a private market investment platform with features like portfolio tracking, analytics, and order management."
      />

      {/* ETHOS */}
      <section className="appContainer py-10 md:py-16">
        <div className="md:flex md:gap-8">

          {/* LEFT */}
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <Heading as="h2" className="mb-3">
              Our Approach
            </Heading>
            <span className="block h-px w-full bg-themeTealLighter" />
          </div>

          {/* RIGHT */}
          <div className="w-full md:w-2/3">
            <div className="grid gap-8 sm:grid-cols-2">
              {ETHOS.map((e) => (
                <div key={e.title}>
                  <h3 className="text-xl font-semibold text-themeTeal mb-2">
                    {e.title}
                  </h3>
                  <p className="text-themeTealLight leading-6">
                    {e.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DESCRIPTION */}
      <section className="appContainer pb-16">
        <div className="rounded bg-themeTealWhite p-6 md:p-10">
          <Heading as="h3" className="mb-4">
            About the Project
          </Heading>

          <p className="text-themeTealLight leading-7 mb-4">
            This platform is designed to simulate a private market investment environment.
            Users can explore companies, track their portfolio, analyze performance,
            and manage buy/sell requests in a simplified way.
          </p>

          <p className="text-themeTealLight leading-7">
            The goal of this project is to understand how real-world financial platforms
            function while building strong fundamentals in frontend development,
            backend APIs, and database integration.
          </p>
        </div>
      </section>

      {/* TEAM SECTION (TEXT ONLY) */}
      <section className="appContainer pb-16 text-center">
        <Heading as="h3" className="mb-6">
          Our Team
        </Heading>

        <div className="bg-white rounded p-6 max-w-xl mx-auto space-y-4">

          <div>
            <p className="text-sm text-themeTealLighter">Team Leader</p>
            <p className="text-lg font-semibold text-themeTeal">
              Mohammad Raja
            </p>
          </div>

          <div>
            <p className="text-sm text-themeTealLighter">Team Members</p>
            <p className="text-themeTeal font-medium">
              Abhishek Kumar, Maanyaay Agarwal, Nitesh Agarwal
            </p>
          </div>

        </div>
      </section>
    </>
  );
}