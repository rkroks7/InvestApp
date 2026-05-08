"use client";

import { useState, FormEvent } from "react";
import { Mail, X } from "lucide-react";
import { Button, Heading } from "@/components/ui";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!email) return;

    setShowPopup(true);
    setEmail("");
  }

  return (
    <section>
      <div className="appContainer">
        <div className="rounded-md bg-themeTealWhite px-6 py-10 md:py-16">
          <div className="mx-auto max-w-xl text-center">
            <Heading as="h3" className="text-themeTeal mb-2">
              Exclusive Updates Await!
            </Heading>

            <p className="text-themeTealLight">
              Subscribe to get the latest private market insights.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col items-center gap-4"
            >
              <div className="flex w-full max-w-lg items-center gap-2 rounded border border-themeTealLighter bg-white p-2">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded bg-themeTealLighter">
                  <Mail className="h-6 w-6 text-themeTealWhite" />
                </span>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="w-full bg-transparent text-themeTeal placeholder-themeTealLighter focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                variant="solid"
                color="skyblue"
                size="md"
                className="w-44"
                text="Subscribe"
              />
            </form>
          </div>
        </div>
      </div>

      {/* ✅ CENTER MODAL */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          
          {/* Modal Box */}
          <div className="relative w-[90%] max-w-md rounded-xl bg-white p-6 shadow-xl animate-fade-in">
            
            {/* Close Button */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            {/* Content */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-themeTeal">
                🎉 Subscription Successful!
              </h3>

              <p className="mt-2 text-sm text-themeTealLight">
                You’ve successfully subscribed to our newsletter.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Stay tuned for exclusive private market insights 🚀
              </p>

              <button
                onClick={() => setShowPopup(false)}
                className="mt-5 rounded-md bg-themeSkyBlue px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}