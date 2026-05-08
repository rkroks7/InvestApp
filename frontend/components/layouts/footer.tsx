"use client";

import { useState } from "react";
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Instagram,
  Plus,
  Minus,
  X,
} from "lucide-react";
import { Button } from "../ui";

type LinkItem = { label: string; content: string };
type LinkGroup = { title: string; items: LinkItem[] };

const groups: LinkGroup[] = [
  {
    title: "Features",
    items: [
      {
        label: "Portfolio Tracking",
        content: "Track your private investments and monitor their performance over time.",
      },
      {
        label: "Market Insights",
        content: "Get real-time insights into private market trends and activities.",
      },
      {
        label: "Private Market News",
        content: "Stay updated with the latest private market news and developments.",
      },
      {
        label: "Analytics Dashboard",
        content: "Visualize your investments with charts and analytics.",
      },
    ],
  },
  {
    title: "Resources",
    items: [
      {
        label: "Investor Education",
        content: "Learn the basics of investing in private markets.",
      },
      {
        label: "Market Trends",
        content: "Explore trends across sectors like fintech, SaaS, and AI.",
      },
      {
        label: "Learning Hub",
        content: "Access curated content to improve your investing knowledge.",
      },
      {
        label: "FAQs",
        content: "Find answers to commonly asked questions.",
      },
    ],
  },
  {
    title: "About",
    items: [
      {
        label: "About Project",
        content: "This is a final year B.Tech project focused on private market investing.",
      },
      {
        label: "Contact",
        content: "You can reach out via email for queries or feedback.",
      },
      {
        label: "Feedback",
        content: "We welcome your suggestions to improve the platform.",
      },
    ],
  },
  {
    title: "Legal",
    items: [
      {
        label: "Privacy Policy",
        content: "Your data is not stored or shared in this demo application.",
      },
      {
        label: "Terms of Use",
        content: "This application is intended for educational purposes only.",
      },
    ],
  },
];

export default function Footer() {
  const [open, setOpen] = useState<number | null>(null);
  const [modal, setModal] = useState<{ title: string; content: string } | null>(null);

  return (
    <footer className="bg-themeTeal text-themeTealWhite">
      <div className="appContainer py-12 md:py-16">

        <p className="mb-6 text-lg font-medium">
          Explore opportunities in private markets
        </p>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {groups.map((g, i) => (
            <nav key={g.title}>
              <button
                className="flex w-full items-center justify-between"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <h4 className="text-lg font-medium">{g.title}</h4>
                <span className="lg:hidden">
                  {open === i ? <Minus /> : <Plus />}
                </span>
              </button>

              <div className={open === i ? "mt-2" : "hidden lg:block mt-2"}>
                <ul className="space-y-3 text-sm">
                  {g.items.map((it) => (
                    <li key={it.label}>
                      <button
                        onClick={() => setModal(it)}
                        className="hover:text-themeTealLight transition"
                      >
                        {it.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          ))}

          {/* Social */}
          <div>
            <div className="mb-4 flex gap-3">
              {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                <span key={i} className="h-10 w-10 flex items-center justify-center rounded-full bg-white/20">
                  <Icon />
                </span>
              ))}
            </div>

            <h4 className="text-lg font-medium">Get in touch</h4>
            <p className="text-sm mt-1 mb-3">
              Have questions or feedback? We'd love to hear from you.
            </p>

            <Button
              text="Contact"
              className="bg-white text-themeTeal! hover:bg-grey-900"
              onClick={() =>
                window.open(
                  "https://mail.google.com/mail/?view=cm&to=mohammadraja5436@gmail.com",
                  "_blank"
                )
              }
            />
          </div>
        </div>

        {/* Bottom */}
        <div className="my-8 h-px bg-white/20" />

        <div className="space-y-2 text-sm">
          <p>© 2025 Invest App. All rights reserved.</p>
          <p>Developed by Mohammad Raja, Abhishek Kumar, Maanyaay Agarwal, Nitesh Agarwal | B.Tech Final Year</p>
        </div>
      </div>

      {/* 🔥 MODAL */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white text-black p-6 rounded-lg max-w-md w-[90%] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute top-3 right-3"
            >
              <X />
            </button>

            <h3 className="text-lg font-semibold mb-2">{modal.label}</h3>
            <p className="text-sm text-gray-600">{modal.content}</p>
          </div>
        </div>
      )}
    </footer>
  );
}