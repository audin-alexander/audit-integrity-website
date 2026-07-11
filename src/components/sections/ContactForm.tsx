"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";

type FormStatus = "idle" | "success";

type ContactFormProps = {
  dict: Dictionary;
};

export default function ContactForm({ dict }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const f = dict.contact.form;
  const serviceOptions = dict.services.groups.flatMap((group) => group.items);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // ---------------------------------------------------------------------
    // Backend integration goes here.
    //
    // This form currently has no backend connected. To wire it up later:
    //   1. Collect the form data, e.g. `const data = new FormData(event.currentTarget)`
    //   2. Send it to an API route (e.g. `app/api/contact/route.ts`) with fetch(),
    //      or to a third-party form/email service (Resend, SendGrid, Formspree, etc.)
    //   3. Handle the response and update `status` / show real errors accordingly.
    // ---------------------------------------------------------------------

    setStatus("success");
    event.currentTarget.reset();
  }

  const inputClasses =
    "w-full rounded-xl border border-navy-950/15 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-navy-950/40 transition-colors duration-200 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20";
  const labelClasses = "mb-2 block text-sm font-medium tracking-wide text-navy-950";
  const required = <span className="text-gold-600">&nbsp;*</span>;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            {f.fullName}
            {required}
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className={inputClasses}
            placeholder={f.fullNamePlaceholder}
          />
        </div>
        <div>
          <label htmlFor="companyName" className={labelClasses}>
            {f.companyName}
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            className={inputClasses}
            placeholder={f.companyNamePlaceholder}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClasses}>
            {f.email}
            {required}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            dir="ltr"
            className={`${inputClasses} text-start`}
            placeholder={f.emailPlaceholder}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            {f.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            dir="ltr"
            className={`${inputClasses} text-start`}
            placeholder={f.phonePlaceholder}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClasses}>
          {f.service}
          {required}
        </label>
        <select id="service" name="service" required defaultValue="" className={inputClasses}>
          <option value="" disabled>
            {f.servicePlaceholder}
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
          <option value={f.serviceOther}>{f.serviceOther}</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          {f.message}
          {required}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={`${inputClasses} resize-none`}
          placeholder={f.messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-semibold tracking-wide text-navy-950 shadow-sm shadow-gold-500/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-lg hover:shadow-gold-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 active:scale-[0.98] sm:w-auto"
      >
        {f.submit}
        <Send size={16} className="rtl:-scale-x-100" aria-hidden="true" />
      </button>

      <p role="status" aria-live="polite" className="text-sm font-medium text-success">
        {status === "success" ? f.successMessage : ""}
      </p>
    </form>
  );
}
