"use client";

import React, { useEffect, useState } from "react";

export default function InvitationCard({ cardRef }) {
  const [details, setDetails] = useState({
    name: "Adhish",
    age: "9",
    date: "Sunday, June 21, 2026",
    time: "7:00 PM",
    venue: "Our Magical Backyard, 123 Celebration Lane",
    rsvp: "555-0199",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const name = params.get("name") || params.get("child") || "Adhish";
      const age = params.get("age") || "9";
      const date = params.get("date") || "Sunday, June 21, 2026";
      const time = params.get("time") || "7:00 PM";
      const venue = params.get("venue") || "Our Magical Backyard, 123 Celebration Lane";
      const rsvp = params.get("rsvp") || "555-0199";

      setDetails({ name, age, date, time, venue, rsvp });
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative w-full max-w-[360px] mx-auto opacity-0 translate-y-12 scale-95"
      style={{ willChange: "transform, opacity" }}
    >
      {/* Decorative Outer Aura */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-yellow-300 via-pink-400 to-cyan-300 rounded-3xl blur opacity-75 animate-pulse" />

      {/* Main Card */}
      <div className="relative bg-white/95 backdrop-blur-md border-[3px] border-amber-300 rounded-[24px] p-6 shadow-2xl overflow-hidden text-neutral-800 flex flex-col justify-between">
        {/* Soft Sparkle Background inside the Card */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-yellow-50/20 opacity-50 pointer-events-none" />

        {/* Card Header */}
        <div className="text-center mb-5">
          <div className="text-5xl mb-2 filter drop-shadow-sm select-none animate-bounce duration-1000">🎂</div>
          <h1 className="font-fredoka text-3xl font-bold text-amber-500 tracking-wide uppercase select-none">
            You&apos;re Invited!
          </h1>
          <p className="font-nunito font-semibold text-neutral-500 mt-1 italic text-sm">
            Join us in celebrating
          </p>
        </div>

        {/* Celebrant Name Spotlight */}
        <div className="text-center mb-6 bg-gradient-to-r from-pink-50 via-amber-50 to-pink-50 py-3 px-4 rounded-2xl border border-amber-100 shadow-inner">
          <h2 className="font-fredoka text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-pink-600 drop-shadow-sm">
            {details.name}
          </h2>
          <p className="font-fredoka text-lg font-bold text-amber-600 mt-1 uppercase tracking-wider">
            {details.age}th Birthday
          </p>
        </div>

        {/* Invitation Specifics */}
        <div className="space-y-4 font-nunito mb-6">
          {/* Date */}
          <div className="flex items-start gap-3.5">
            <span className="text-2xl mt-0.5 select-none filter drop-shadow">📅</span>
            <div className="flex-1">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">Date</p>
              <p className="text-neutral-700 font-semibold text-base leading-tight">
                {details.date}
              </p>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start gap-3.5">
            <span className="text-2xl mt-0.5 select-none filter drop-shadow">⏰</span>
            <div className="flex-1">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">Time</p>
              <p className="text-neutral-700 font-semibold text-base leading-tight">
                {details.time}
              </p>
            </div>
          </div>

          {/* Venue */}
          <div className="flex items-start gap-3.5">
            <span className="text-2xl mt-0.5 select-none filter drop-shadow">📍</span>
            <div className="flex-1">
              <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">Venue</p>
              <p className="text-neutral-700 font-semibold text-sm leading-snug">
                {details.venue}
              </p>
            </div>
          </div>

          {/* RSVP */}
          <div className="flex items-start gap-3.5 bg-pink-50/60 p-3 rounded-xl border border-pink-100/80">
            <span className="text-2xl select-none filter drop-shadow">☎</span>
            <div className="flex-1">
              <p className="text-xs font-bold text-pink-500 uppercase tracking-wide">RSVP</p>
              <a
                href={`tel:${details.rsvp.replace(/[^0-9+]/g, "")}`}
                className="text-pink-600 font-bold hover:underline transition text-base block leading-tight"
              >
                {details.rsvp}
              </a>
            </div>
          </div>
        </div>

        {/* Playful footer ribbon */}
        <div className="text-center font-fredoka text-xs text-neutral-400 select-none uppercase tracking-widest border-t border-neutral-100 pt-3">
          See you at the party! 🎉
        </div>
      </div>
    </div>
  );
}
