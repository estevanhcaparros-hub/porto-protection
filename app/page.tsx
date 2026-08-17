"use client";
import { useState } from "react";
import { Heart, Activity, Wallet, House, Users, ShieldCheck } from "lucide-react";
export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const response = await fetch("https://formspree.io/f/xdendkjg", {
    method: "POST",
    body: formData,
    headers: {
      Accept: "application/json",
    },
  });

  if (response.ok) {
    setSubmitted(true);
    form.reset();
  }
};
  return (
    <main>
      <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/PORTOPROTECTION.png')",
        }}
      >
        <nav className="absolute top-6 right-160 z-10 flex items-center gap-10 px-12 py-8 text-lg font-semibold text-[#0B2D5C]">
          <a href="#" className="hover:opacity-60">
            Home
          </a>

          <a href="#protection" className="hover:opacity-60">
            Protection
          </a>

          <a href="#about" className="hover:opacity-60">
            About Us
          </a>

          <a href="#quote" className="hover:opacity-60">
            Contact
          </a>

          <a
            href="#quote"
            className="rounded-md bg-[#0B2D5C] px-5 py-3 text-white hover:opacity-90"
          >
            Get a Quote
          </a>
        </nav>
{/* Logo somente no mobile */}
<img
  src="/PP.png"
  alt="Porto Protection"
  className="md:hidden absolute top-6 left-6 w-44 h-auto z-20"
/>

        <div className="absolute left-6 md:left-24 top-[42%] md:top-1/2 -translate-y-1/2 mt-0 md:mt-14 z-10 max-w-xl">
  <p className="text-sm font-semibold tracking-[0.25em] text-slate-700 mb-5 relative -translate-y-6 md:translate-y-0">
    LIFE INSURANCE & PROTECTION
  </p>

  <div className="w-20 h-px bg-slate-700 mb-8"></div>

  <h1 className="text-5xl md:text-6xl relative -translate-y-8 md:translate-y-0 font-semibold leading-[1.05] text-[#0B2D5C] mb-6">
    Protect what
    <br />
    matters most.
  </h1>

  <p className="text-x1 md:text-2x1 font-bold text-white leading-relaxed mb-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
    Life insurance and protection tailored
    <br />
    to you, your family and your future.
  </p>

  <div className="flex items-center gap-2 md:gap-5">
    <a
      href="#quote"
      className="bg-[#0B2D5C] text-white px-5 py-3 md:px-8 md:py-4 rounded-md font-semibold hover:bg-blue-800 transition"
    >
      Get a Free Quote →
    </a>

    <a
      href="#protection"
      className="border border-slate-400 text-white md:text-slate-700 px-8 py-4 rounded-md font-semibold hover:bg-white/20"
    >
      Learn More
    </a>
  </div>
</div>
      </section>
      <section
  id="protection"
  className="bg-slate-50 px-10 py-20"
>
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-12">
      <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-3">
        OUR PROTECTION
      </p>

      <h2 className="text-4xl font-bold text-[#0B2D5C]">
        Protection for every stage of life
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100">
        <Heart className="w-10 h-10 text-[#0B2D5C] mb-5" />
        <h3
        className="text-2xl font-bold text-[#0B2D5C] mb-4">

          Life Insurance
        </h3>
        <p className="text-slate-600 mb-6">
          Financial protection for the people who matter most to you.
        </p>
        <a href="#life-insurance" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100">
        <Activity className="w-10 h-10 text-[#0B2D5C] mb-5" />
        <h3 className="text-2xl font-bold text-[#0B2D5C] mb-4">
          Critical Illness Cover
        </h3>
        <p className="text-slate-600 mb-6">
          Financial support if you are diagnosed with a covered critical illness.
        </p>
        <a href="#critical-illness" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100"
      ><Wallet className="w-10 h-10 text-[#0B2D5C] mb-5" />
        <h3 className="text-2xl font-bold text-[#0B2D5C] mb-4">
          Income Protection
        </h3>
        <p className="text-slate-600 mb-6">
          Help protect your income if illness or injury prevents you from working.
        </p>
        <a href="#income-protection" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100"
      ><House className="w-10 h-10 text-[#0B2D5C] mb-5" />
        <h3 className="text-2xl font-bold text-[#0B2D5C] mb-4">
          Mortgage Protection
        </h3>
        <p className="text-slate-600 mb-6">
          Protection designed to help secure your home and mortgage.
        </p>
        <a href="#mortgage-protection" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100"
      ><Users className="w-10 h-10 text-[#0B2D5C] mb-5" />
        <h3 className="text-2xl font-bold text-[#0B2D5C] mb-4">
          Family Income Benefit
        </h3>
        <p className="text-slate-600 mb-6">
          Regular financial support to help your family maintain their lifestyle.
        </p>
        <a href="#family-income-benefit" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-md border border-slate-100">

        <h3 className="text-2xl font-bold text-[#0B2D5C] mb-4"
        ><ShieldCheck className="w-10 h-10 text-[#0B2D5C] mb-5" />
          Accident Protection
        </h3>
        <p className="text-slate-600 mb-6">
          Extra financial protection when an unexpected accident happens.
        </p>
        <a href="#accident-protection" className="font-semibold text-[#0B2D5C]">
          Learn More →
        </a>
      </div>

    </div>
  </div>
</section>
<section id="life-insurance" className="bg-slate-50 px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">

    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      LIFE INSURANCE
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Protect the people who matter most
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Life insurance can provide financial support for your loved ones if you
      pass away during the term of your policy. The money could help your family
      with everyday living costs, mortgage payments and other financial
      commitments.
    </p>

    <a
      href="#quote"
      className="inline-block mt-8 rounded-md bg-[#0B2D5C] px-6 py-3 text-white font-semibold hover:opacity-90"
    >
      Get a Free Quote →
    </a>

  </div>
</section>


<section id="critical-illness" className="bg-slate-50 px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">
    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      CRITICAL ILLNESS COVER
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Financial support when you need it most
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Critical Illness Cover can provide a lump sum payment if you are
      diagnosed with a covered critical illness, helping you focus on your
      recovery and your family instead of financial worries.
    </p>
  </div>
</section>
  ...
<section id="income-protection" className="bg-white px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">
    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      INCOME PROTECTION
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Protect your income when you cannot work
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Income Protection can provide a regular income if illness or injury
      prevents you from working, helping you continue to meet your everyday
      financial commitments while you recover.
    </p>
  </div>
</section>
<section id="mortgage-protection" className="bg-slate-50 px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">
    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      MORTGAGE PROTECTION
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Protect your home and your family
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Mortgage Protection can help provide financial security for your family
      if the unexpected happens, helping them meet mortgage commitments and
      protect the home they depend on.
    </p>
  </div>
</section>
<section id="family-income-benefit" className="bg-white px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">
    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      FAMILY INCOME BENEFIT
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Financial support for the people you love
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Family Income Benefit can provide your family with a regular income
      if you pass away during the policy term, helping them manage everyday
      expenses and maintain their standard of living.
    </p>
  </div>
</section>
<section id="accident-protection" className="bg-slate-50 px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">

    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      ACCIDENT PROTECTION
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Extra protection when the unexpected happens
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      Accident Protection can provide financial support following an unexpected
      accident, helping you and your family manage the financial impact while
      you focus on recovery.
    </p>

  </div>
</section>

<section id="about" className="bg-white px-10 py-20">
  <div className="max-w-4xl mx-auto text-center">
    
    <p className="text-sm font-semibold tracking-[0.25em] text-[#0B2D5C] mb-4">
      ABOUT US
    </p>

    <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 mb-6">
      Protection built around you
    </h2>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
      At Porto Protection, we believe protecting the people and things that
      matter most should be simple and personal. We take the time to understand
      your needs and help you explore protection options that suit your
      circumstances.
    </p>

    <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto mt-5">
      We work with some of the UK&apos;s leading insurance providers to help
      you find protection that suits your needs and circumstances.
    </p>

  </div>
</section>
<section id="quote" className="bg-[#0B2D5C] px-10 py-20">
  <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

    <div>
      <p className="text-sm font-semibold tracking-[0.25em] text-white/70 mb-4">
        GET PROTECTED
      </p>

      <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
        Get your free quote
      </h2>

      <p className="text-xl text-white/90 leading-relaxed max-w-lg">
        Tell us a little about yourself and the protection you are looking for.
        We will get in touch to discuss your options.
      </p>
    </div>

    <div className="bg-white rounded-xl p-8 lg:p-10 shadow-xl">
      <form
  onSubmit={handleSubmit}
  
  className="space-y-5"
>

        <div>
          <label className="block text-[#0B2D5C] font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            className="w-full border border-slate-300 rounded-md px-4 py-3 text-slate-900 outline-none focus:border-[#0B2D5C]"
          />
        </div>

        <div>
          <label className="block text-[#0B2D5C] font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="Your email address"
            className="w-full border border-slate-300 rounded-md px-4 py-3 text-slate-900 outline-none focus:border-[#0B2D5C]"
          />
        </div>

        <div>
          <label className="block text-[#0B2D5C] font-semibold mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="Your phone number"
            className="w-full border border-slate-300 rounded-md px-4 py-3 text-slate-900 outline-none focus:border-[#0B2D5C]"
          />
        </div>

        <div>
          <label className="block text-[#0B2D5C] font-semibold mb-2">
            Type of Protection
          </label>

          <select
          name="protection"
            defaultValue=""
            className="w-full border border-slate-300 rounded-md px-4 py-3 text-slate-900 outline-none focus:border-[#0B2D5C]"
          >
            <option value="" disabled>
              Select protection
            </option>
            <option>Life Insurance</option>
            <option>Critical Illness Cover</option>
            <option>Income Protection</option>
            <option>Mortgage Protection</option>
            <option>Family Income Benefit</option>
            <option>Accident Protection</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-[#0B2D5C] text-white py-4 rounded-md font-bold text-lg hover:opacity-90 transition"
        >
          Request My Free Quote →
        </button>

        <p className="text-xs text-slate-500 text-center leading-relaxed">
          By submitting this form, you agree to be contacted about your protection enquiry.
        </p>

      </form>
      {submitted && (
  <div className="mt-5 rounded-lg bg-green-50 border border-green-200 p-4 text-center">
    <p className="font-semibold text-green-800">
      Thank you! Your request has been received.
    </p>
    <p className="text-sm text-green-700 mt-1">
      We will be in touch shortly to discuss your protection options.
    </p>
  </div>
)}
    </div>

  </div>
</section>
<footer className="bg-[#123a78] text-white py-10 px-6">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-xl font-semibold tracking-widest">
      PORTO PROTECTION
    </h2>

    <p className="text-sm text-slate-300 mt-2">
      Life Insurance & Protection
    </p>

    <div className="flex justify-center gap-6 mt-6 text-sm">
      <a href="#" className="hover:text-blue-300">Home</a>
      <a href="#protection" className="hover:text-blue-300">Protection</a>
      <a href="#about" className="hover:text-blue-300">About Us</a>
      <a href="#quote" className="hover:text-blue-300">Contact</a>
    </div>

    <div className="border-t border-slate-700 mt-8 pt-6 text-xs text-slate-400">
      © 2026 Porto Protection. All rights reserved.
    </div>
  </div>
</footer>
<a
  href="https://wa.me/447475729876?text=Hello%2C%20I%20found%20you%20through%20Porto%20Protection%20and%20would%20like%20to%20know%20more%20about%20your%20protection%20options."
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:scale-105 transition-transform"
  aria-label="Contact us on WhatsApp"
>
  <svg
  viewBox="0 0 32 32"
  className="h-8 w-8 fill-current"
  aria-hidden="true"
>
  <path d="M16.04 3C8.83 3 3 8.74 3 15.82c0 2.49.73 4.91 2.12 6.98L3 29l6.42-2.05a13.2 13.2 0 0 0 6.61 1.78h.01C23.25 28.73 29 23 29 15.91 29 8.83 23.25 3 16.04 3zm7.65 18.32c-.32.89-1.87 1.7-2.58 1.8-.66.07-1.5.1-2.42-.15-.56-.15-1.28-.42-2.2-.81-3.87-1.65-6.39-5.5-6.58-5.75-.19-.25-1.57-2.05-1.57-3.91 0-1.86.99-2.78 1.34-3.16.35-.38.77-.48 1.03-.48h.74c.24 0 .56-.09.88.66.32.76 1.09 2.62 1.18 2.81.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.98 1.59 2.11 2.58 1.45 1.27 2.67 1.66 3.05 1.85.38.19.61.16.83-.1.22-.25.96-1.1 1.21-1.48.26-.38.51-.32.86-.19.35.13 2.23 1.03 2.61 1.22.38.19.64.28.73.44.1.16.1.92-.22 1.81z" />
</svg>
</a>

</main>
);
}
