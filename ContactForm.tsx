"use client";

import { useState, FormEvent } from "react";
import Button from "./Button";

const serviceOptions = [
  "Search Engine Optimization (SEO)",
  "Generative Engine Optimization (GEO)",
  "Marketing Strategy & Launch Plans",
  "Bookstore & Retail Placement",
  "Launch Events & Book Tours",
  "Paid Ads Management",
  "Email Marketing & Promotional Campaigns",
  "Listing & Metadata Optimization",
  "Author Website & Social Media",
  "Public Relations & Media Outreach",
  "ARC Distribution & Reviews",
  "Marketing & Promotional Assets",
  "Not sure yet / General inquiry",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Basic client-side validation
    const fullName = (formData.get("fullName") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const details = (formData.get("details") as string)?.trim();

    if (!fullName || !email || !details) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      // Netlify Forms expects form-urlencoded data
      const body = new URLSearchParams();
      formData.forEach((value, key) => {
        body.append(key, value.toString());
      });

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        "Something went wrong. Please try again or email solomon.authorvisibility@gmail.com directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-pistachio/60 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-hunter"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-serif text-xl font-semibold text-midnight mb-2">
          Message Sent Successfully
        </h3>
        <p className="text-midnight/80 mb-6">
          Thank you for reaching out. Solomon will review your inquiry and
          respond as soon as possible.
        </p>
        <Button type="button" variant="outline" onClick={() => setStatus("idle")}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      {/* Required for Netlify Forms */}
      <input type="hidden" name="form-name" value="contact" />

      {/* Honeypot field for spam protection (hidden from users) */}
      <p className="hidden">
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" />
        </label>
      </p>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-midnight mb-1.5"
          >
            Full Name <span className="text-hunter">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight"
            placeholder="Your name"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-midnight mb-1.5"
          >
            Email Address <span className="text-hunter">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="bookTitle"
            className="block text-sm font-medium text-midnight mb-1.5"
          >
            Book Title
          </label>
          <input
            type="text"
            id="bookTitle"
            name="bookTitle"
            className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight"
            placeholder="Title of your book"
          />
        </div>
        <div>
          <label
            htmlFor="bookGenre"
            className="block text-sm font-medium text-midnight mb-1.5"
          >
            Book Genre
          </label>
          <input
            type="text"
            id="bookGenre"
            name="bookGenre"
            className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight"
            placeholder="e.g. Literary Fiction, Memoir"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="serviceRequired"
          className="block text-sm font-medium text-midnight mb-1.5"
        >
          Service Required
        </label>
        <select
          id="serviceRequired"
          name="serviceRequired"
          className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="details"
          className="block text-sm font-medium text-midnight mb-1.5"
        >
          Book Description or Project Details{" "}
          <span className="text-hunter">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          className="w-full px-4 py-2.5 border border-sage/60 rounded-sm bg-ivory focus:border-forest focus:ring-1 focus:ring-forest outline-none transition-colors text-midnight resize-y"
          placeholder="Tell us about your book, your goals, and anything else that would help us understand how we can support you."
        />
      </div>

      {status === "error" && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm rounded-sm">
          {errorMessage}
        </div>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={status === "loading"}
        className="w-full sm:w-auto"
      >
        {status === "loading" ? "Sending..." : "Submit Inquiry"}
      </Button>
    </form>
  );
}
