"use client";

import { useState, useEffect } from "react";

/* ---------- types ---------- */
export type ContactFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: "Retail Investor" | "Institutional Investor" | "Partner" | "Other";
  message: string;
  agree: boolean;
};

const ROLES = ["Retail Investor", "Institutional Investor", "Partner", "Other"] as const;

export default function ContactForm({
  onSubmit,
  resetTrigger,
  className = "",
}: {
  onSubmit?: (data: ContactFormValues) => void;
  resetTrigger?: number;
  className?: string;
}) {
  const [v, setV] = useState<ContactFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "Retail Investor",
    message: "",
    agree: false,
  });

  function update<K extends keyof ContactFormValues>(k: K, val: ContactFormValues[K]) {
    setV((s) => ({ ...s, [k]: val }));
  }

  // 🔥 RESET FORM WHEN TRIGGER CHANGES
  useEffect(() => {
    setV({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "Retail Investor",
      message: "",
      agree: false,
    });
  }, [resetTrigger]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(v);
      }}
      className={`rounded bg-themeTealWhite p-6 ${className}`}
    >
      <h3 className="mb-3 text-xl font-semibold text-themeTeal">
        Send us a Message
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="First Name" value={v.firstName} onChange={(e) => update("firstName", e.target.value)} />
        <Input label="Last Name" value={v.lastName} onChange={(e) => update("lastName", e.target.value)} />
        <Input label="Email" type="email" value={v.email} onChange={(e) => update("email", e.target.value)} />
        <Input label="Contact Number" value={v.phone} onChange={(e) => update("phone", e.target.value)} />
      </div>

      {/* ROLE */}
      <fieldset className="mt-4">
        <legend className="mb-2 text-sm text-themeTealLight">I’m a</legend>
        <div className="flex flex-wrap gap-3">
          {ROLES.map((r) => (
            <label key={r} className="flex items-center gap-2 text-themeTeal">
              <input
                type="radio"
                checked={v.role === r}
                onChange={() => update("role", r)}
              />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      {/* MESSAGE */}
      <label className="mt-4 block">
        <div className="mb-1 text-sm text-themeTealLight">Message</div>
        <textarea
          value={v.message}
          onChange={(e) => update("message", e.target.value)}
          rows={4}
          className="w-full rounded border border-themeTealLighter bg-white text-black px-3 py-2 outline-none focus:border-themeTeal"
        />
      </label>

      {/* CHECKBOX */}
      <label className="mt-4 flex gap-2 text-themeTealLight">
        <input
          type="checkbox"
          checked={v.agree}
          onChange={(e) => update("agree", e.target.checked)}
        />
        I agree to Terms & Conditions
      </label>

      {/* BUTTON */}
      <button
        type="submit"
        disabled={!v.agree}
        className="mt-6 w-full rounded bg-themeTeal py-2 font-semibold text-white hover:bg-themeSkyBlue disabled:opacity-50"
      >
        Send Message
      </button>
    </form>
  );
}

/* ---------- Input ---------- */
function Input({
  label,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
}) {
  return (
    <label>
      <div className="mb-1 text-sm text-themeTealLight">{label}</div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded border border-themeTealLighter bg-white text-black px-3 py-2 outline-none focus:border-themeTeal"
      />
    </label>
  );
}