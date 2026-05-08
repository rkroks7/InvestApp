"use client";

import { useState } from "react";
import { PageTitle } from "@/components/containers";
import { ContactInfo, ContactForm } from "@/components/subcomponents";

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);
  const [userName, setUserName] = useState("");
  const [resetKey, setResetKey] = useState(0);

  const handleSubmit = (data: any) => {
    const name = data.firstName || "";

    const otp = prompt("Enter OTP");

    if (otp === "5436") {
      setUserName(name);
      setShowPopup(true);

      // 🔥 RESET FORM
      setResetKey((prev) => prev + 1);
    } else {
      alert("Invalid OTP ❌");
    }
  };

  return (
    <>
      <PageTitle
        heading="We’d love to hear from you."
        description="Our team is ready to help you."
      />

      <section className="appContainer py-10">
        <div className="grid md:grid-cols-2 gap-6">
          <ContactInfo />
          <ContactForm onSubmit={handleSubmit} resetTrigger={resetKey} />
        </div>
      </section>

      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-lg text-center relative w-[90%] max-w-md">

            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold text-themeTeal mb-2">
              🎉 Success
            </h2>

            <p className="text-themeTealLight">
              Thanks for contacting us <b>{userName}</b>, <br />
              we’ll reach out to you soon.
            </p>

          </div>

        </div>
      )}
    </>
  );
}