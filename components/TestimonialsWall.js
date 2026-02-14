"use client";

import { useEffect, useRef } from "react";

const TestimonialsWall = () => {
  const testimonialsWall = [
    {
      name: "PowerHouse LA",
      country: "USA",
      quote:
        "Arif did an excellent job. He showed up on time and communicated clearly throughout the project. His work was clean and professional. He solved problems quickly and never cut corners. The final result exceeded my expectations. I would hire him again without hesitation. Highly recommended.",
      highlight:
        "The final result exceeded my expectations. I would hire him again without hesitation.",
    },
    {
      name: "Scuba Master",
      country: "Saudi Arabia",
      quote:
        "Arif is highly recommended for Google Business Profile reinstatement. Our three profiles had been suspended for over three months, and he successfully recovered them within a week. Thank you, Arif!",
      highlight:
        "Our three profiles had been suspended for over three months, and he successfully recovered them within a week.",
    },
    {
      name: "Kregg",
      country: "USA",
      quote:
        "Arif worked a miracle in less than 24 hours getting our GMB listing out of suspension. I had already tried multiple appeals and even reached out to the Google community with no success. Arif knew exactly what to do, handled everything quickly, and communicated clearly throughout the process. If you ever find yourself stuck in Google 'hell,' this is the guy to call. Highly recommended!",
      highlight:
        "Arif worked a miracle in less than 24 hours getting our GMB listing out of suspension.",
    },
    {
      name: "Sam",
      country: "USA",
      quote:
        "He was really a pleasure to work with, very professional and thorough. I would definitely hire him again. Thank you!",
      highlight:
        "Very professional and thorough. I would definitely hire him again.",
    },
    {
      name: "Liqued liner",
      country: "USA",
      quote:
        "Google My Business expert needed to list business with multiple locations, previously denied listing. Arif got us listed successfully.",
      highlight:
        "Arif got our multi‑location business listed successfully after previous denials.",
    },
    {
      name: "Salem Al-amri",
      country: "USA",
      quote:
        "Practical and quick to respond. His work is excellent, very patient, and masterful in his work. Thank you, Mr. Aref.",
      highlight:
        "Practical and quick to respond. His work is excellent and very patient.",
    },
    {
      name: "hassakhan736",
      country: "United Kingdom",
      quote:
        "Brilliant service – within a day, my business was reinstated. Highly recommended.",
      highlight:
        "Brilliant service – within a day, my business was reinstated.",
    },
    {
      name: "harryhermanan",
      country: "Indonesia",
      quote:
        "My account became active again after 3 days I contacted Arif. My account was suspended for a very long time even after I already submitted an appeal to Google, and I was just frustrated about it. Thank you Arif, will definitely use his service in the future.",
      highlight: "My account became active again after 3 days I contacted Arif.",
    },
    {
      name: "anita8911",
      country: "United States",
      quote: "Thank you for your help and professionalism!",
      highlight: "Help and professionalism!",
    },
    {
      name: "asadjay",
      country: "United States",
      quote:
        "He is the best expert who can reinstate your suspended Google My Business profile and GMB listing.",
      highlight:
        "Best expert to reinstate your suspended Google My Business profile.",
    },
    {
      name: "kiwigirlontour",
      country: "Australia",
      quote: "So simple! Would highly recommend.",
      highlight: "So simple! Would highly recommend.",
    },
    {
      name: "samfredi",
      country: "United Kingdom",
      quote:
        "Arif Shaik is TOP‑NOTCH! His work in Local SEO exceeded expectations with remarkable professionalism and data depth, making a real impact. Plus, his politeness, proactive communication, and level of cooperation were simply outstanding.",
      highlight:
        "His work in Local SEO exceeded expectations with remarkable professionalism and data depth.",
    },
    {
      name: "jbowens26",
      country: "United States",
      quote: "Superior work. Will work with him in the future.",
      highlight: "Superior work. Will work with him in the future.",
    },
    {
      name: "kiwigirlontour",
      country: "Australia",
      quote:
        "I absolutely encourage everybody to use this service – after months of trying to do it myself, it was done in days!",
      highlight:
        "After months of trying to do it myself, it was done in days!",
    },
    {
      name: "altanaka3000",
      country: "South Africa",
      quote:
        "Arif Shaik truly exceeded my expectations with his innovative approach to Local SEO. His proactive communication and politeness made the collaboration seamless, and he delivered everything on time. Highly recommend working with him!",
      highlight:
        "Truly exceeded my expectations with his innovative approach to Local SEO.",
    },
    {
      name: "anita8911",
      country: "United States",
      quote:
        "Excellent service! I am beyond happy and grateful for your help. I am looking forward to working with you in the future! Highly recommend.",
      highlight:
        "Excellent service! I am beyond happy and grateful for your help.",
    },
    {
      name: "acfuller86",
      country: "United States",
      quote:
        "Very good, understood my needs and was successful in restoring my Google Business profile. I highly recommend—fast, affordable, effective, great communication. If you need Google Business profile help, I wouldn't look any further. This guy is an expert!",
      highlight:
        "Successful in restoring my Google Business profile—fast, affordable, effective, great communication.",
    },
    {
      name: "sterling4ever",
      country: "United States",
      quote:
        "I cannot express how grateful I am for the outstanding service I received in getting my Google Business profile reinstated. After struggling with this issue on my own for months, I reached out to Arif and they worked their magic! The process was smooth and efficient—within just a few days, my profile was back up and running. They were professional, knowledgeable, and clearly understood the intricacies of Google's systems. Communication was excellent throughout, and they kept me informed at every step of the way. If you're having trouble with your Google Business profile, look no further. I highly recommend Arif for their expertise and dedication. They truly went above and beyond to help me.",
      highlight:
        "Within just a few days, my profile was back up and running after months of struggling on my own.",
    },
    {
      name: "Fletcher Law",
      country: "USA",
      quote:
        "Our law firm faced a hard suspension due to our serviced office location. We were completely stuck and didn't know what to do. Arif handled everything professionally and recovered our profile with proper documentation in just 7 days. His expertise with complex suspension cases is outstanding.",
      highlight:
        "Hard suspension recovered with proper documentation in just 7 days.",
    },
    {
      name: "Front Porch Solutions",
      country: "USA",
      quote:
        "We're a service area business and ran into video verification issues that kept getting rejected. After weeks of trying on our own, we hired Arif. He successfully escalated our case and got us verified in 29 days. Finally back on Google Maps!",
      highlight:
        "Successfully escalated and verified our service area business in 29 days.",
    },
    {
      name: "LV Psychic Reading",
      country: "USA",
      quote:
        "We got hit with a licensed service policy violation and thought we were done. Arif helped us with compliance documentation and set up a fresh account properly. The entire recovery took 29 days and we're now fully compliant and active.",
      highlight:
        "Recovered from policy violation with compliance documentation in 29 days.",
    },
    {
      name: "Dental Clinic",
      country: "USA",
      quote:
        "We have multiple locations and ran into a duplicate profile issue that triggered a quality violation. Arif identified the problem, merged our profiles correctly, and got us reinstated in just 15 days. Our patients can find us again!",
      highlight:
        "Duplicate profile issue resolved and reinstated in just 15 days.",
    },
  ];

  // Split testimonials into 3 columns for masonry layout
  const column1 = testimonialsWall.filter((_, i) => i % 3 === 0);
  const column2 = testimonialsWall.filter((_, i) => i % 3 === 1);
  const column3 = testimonialsWall.filter((_, i) => i % 3 === 2);

  const column1Ref = useRef(null);
  const column2Ref = useRef(null);
  const column3Ref = useRef(null);

  useEffect(() => {
    // Auto-scroll animation for each column
    const scrollColumn = (ref, speed) => {
      if (!ref.current) return;

      let scrollAmount = 0;
      const scroll = () => {
        if (ref.current) {
          scrollAmount += speed;
          if (scrollAmount >= ref.current.scrollHeight / 2) {
            scrollAmount = 0;
          }
          ref.current.scrollTop = scrollAmount;
        }
      };

      const interval = setInterval(scroll, 50);
      return () => clearInterval(interval);
    };

    const cleanup1 = scrollColumn(column1Ref, 0.5);
    const cleanup2 = scrollColumn(column2Ref, 0.7);
    const cleanup3 = scrollColumn(column3Ref, 0.6);

    return () => {
      cleanup1?.();
      cleanup2?.();
      cleanup3?.();
    };
  }, []);

  const getCountryFlag = (country) => {
    const flags = {
      USA: "🇺🇸",
      "United States": "🇺🇸",
      "United Kingdom": "🇬🇧",
      "Saudi Arabia": "🇸🇦",
      Indonesia: "🇮🇩",
      Australia: "🇦🇺",
      "South Africa": "🇿🇦",
    };
    return flags[country] || "🌍";
  };

  const TestimonialCard = ({ testimonial }) => (
    <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600/50 rounded-2xl p-6 mb-6 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

      {/* Star rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 fill-yellow-400"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Author info */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-700/50">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-white text-base">{testimonial.name}</h4>
          <p className="text-sm text-slate-400">
            {getCountryFlag(testimonial.country)} {testimonial.country}
          </p>
        </div>
      </div>

      {/* Highlighted quote with quotation marks */}
      <div className="relative mb-4">
        <svg className="absolute -top-2 -left-1 w-8 h-8 text-indigo-500/20 fill-current" viewBox="0 0 24 24">
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
        </svg>
        <p className="text-lg font-bold text-white leading-relaxed pl-6 italic">
          {testimonial.highlight}
        </p>
      </div>

      {/* Full quote */}
      <p className="text-sm text-slate-300 leading-relaxed">
        {testimonial.quote}
      </p>

      {/* Verified badge */}
      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-green-400 bg-green-400/10 px-3 py-1.5 rounded-full border border-green-400/20">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
        </svg>
        Verified Client
      </div>
    </div>
  );

  const Column = ({ testimonials, columnRef }) => (
    <div
      ref={columnRef}
      className="overflow-hidden h-[600px] md:h-[800px]"
      style={{ scrollBehavior: "smooth" }}
    >
      <div className="space-y-0">
        {/* Duplicate testimonials for seamless loop */}
        {[...testimonials, ...testimonials].map((testimonial, index) => (
          <TestimonialCard
            key={`${testimonial.name}-${index}`}
            testimonial={testimonial}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section className="py-24 bg-slate-900 text-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            What Clients Say
          </h2>
          <p className="text-slate-400 text-lg">
            Real reviews from real businesses I've helped recover from Google
            suspensions. Join 500+ satisfied clients who got their profiles
            back.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          <Column testimonials={column1} columnRef={column1Ref} />
          <Column testimonials={column2} columnRef={column2Ref} />
          <Column testimonials={column3} columnRef={column3Ref} />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsWall;
