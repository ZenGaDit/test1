import { useEffect, useRef, useState } from "react";

const infoTiles = [
  { label: "Penname", value: "Khang", icon: "crown" },
  { label: "Age", value: "18 Years", icon: "calendar" },
  { label: "Location", value: "Vietnam", icon: "map" },
  { label: "MBTI", value: "INTP", icon: "message" },
  { label: "Favorite", value: "Web, Lua Script, VFX Roblox", icon: "spark" },
  { label: "My Love", value: "Heart", icon: "heart" },
];

const languages = [
  ["JavaScript", "Frontend logic and UI interaction", "68%"],
  ["Lua", "Roblox scripting and gameplay systems", "72%"],
  ["HTML / CSS", "Layouts, Tailwind and responsive UI", "74%"],
  ["Tailwind CSS", "Utility-first styling and clean responsive layouts", "66%"],
  ["React", "Components and app structure", "63%"],
  ["Node.js", "Local tooling and small APIs", "52%"],
];

const projects = [
  {
    title: "x2Eterniz Logo System",
    tag: "Signature Logo",
    body: "Futuristic signature logo project with logo variations, color palette and visual identity.",
    image: "/project-x2eterniz.png",
    status: "DONE",
    statusTone: "green",
    tags: ["Graphic Design", "Branding"],
    accent: "from-sky-500/35",
  },
  {
    title: "Amethyst Hub (Script Roblox)",
    tag: "Lua Script",
    body: "Making game automatic A-Z.                                                                                                                    ",
    image: "/amethyst.png",
    status: "DONE",
    statusTone: "green",
    tags: ["Lua Script", "Roblox"],
    accent: "from-cyan-400/35",
  },
  {
    title: "Discord Music Bot",
    tag: "NodeJS / LavaLink",
    body: "A clean and powerful Discord music bot with smooth playback, playlist support, queue control, loop, skip, pause, resume, and volume settings.",
    image: "/music.png",
    status: "DONE",
    statusTone: "green",
    tags: ["Web Design", "React"],
    accent: "from-violet-400/30",
  },
];

const spotifyUrl = "https://open.spotify.com/playlist/3eqYnnGKrkD3ZMpPQXrw02?si=cc747699ee854644";
const spotifyEmbedUrl =
  "https://open.spotify.com/embed/playlist/3eqYnnGKrkD3ZMpPQXrw02?utm_source=generator";

const socials = [
  { name: "Discord", href: "#spotify", icon: "discord" },
  { name: "Instagram", href: "#spotify", icon: "instagram" },
  { name: "Facebook", href: "#spotify", icon: "facebook" },
  { name: "GitHub", href: "#spotify", icon: "github" },
];

const motionModes = [
  ["off", "OFF"],
  ["smooth", "SM"],
  ["full", "FULL"],
];

function getInitialSetting(key, fallback) {
  if (typeof window === "undefined") return fallback;

  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function SocialIcon({ type }) {
  const common = {
    className: "size-5",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
  };

  if (type === "discord") {
    return (
      <svg {...common}>
        <path d="M20.3 4.4A16.8 16.8 0 0 0 16.2 3l-.2.4c-.2.4-.3.8-.5 1.2a15.6 15.6 0 0 0-7 0c-.2-.4-.3-.8-.5-1.2L7.8 3a16.8 16.8 0 0 0-4.1 1.4C1.1 8.2.4 11.9.8 15.5A16.9 16.9 0 0 0 5.9 18l.6-.9.4-.8a10.8 10.8 0 0 1-1.6-.8l.4-.3a12 12 0 0 0 12.6 0l.4.3c-.5.3-1 .6-1.6.8l.4.8.6.9a16.9 16.9 0 0 0 5.1-2.5c.5-4.2-.8-7.8-2.9-11.1ZM8.2 13.3c-1 0-1.8-.9-1.8-2s.8-2 1.8-2c1.1 0 1.9.9 1.8 2 0 1.1-.8 2-1.8 2Zm7.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2c1.1 0 1.9.9 1.8 2 0 1.1-.8 2-1.8 2Z" />
      </svg>
    );
  }

  if (type === "instagram") {
    return (
      <svg {...common}>
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.9 1.7a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7.2a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6Zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z" />
      </svg>
    );
  }

  if (type === "facebook") {
    return (
      <svg {...common}>
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.5 2.4 1.1 2.9.8.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.2-4.7-5A3.9 3.9 0 0 1 6.5 8.7c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.6 9.6 0 0 1 5.2 0C16.5 5.7 17.4 6 17.4 6c.6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.8c0 3.9-2.4 4.7-4.7 5 .4.3.8 1 .8 2V21c0 .3.2.6.8.5A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function ControlIcon({ type }) {
  const common = {
    className: "size-5",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (type === "sun") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.9 4.9 1.4 1.4" />
        <path d="m17.7 17.7 1.4 1.4" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.9 19.1 1.4-1.4" />
        <path d="m17.7 6.3 1.4-1.4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M20.4 14.5A7.7 7.7 0 0 1 9.5 3.6 8.5 8.5 0 1 0 20.4 14.5Z" />
    </svg>
  );
}

function RailIcon({ type }) {
  const common = {
    className: "size-5 shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (type === "user") {
    return (
      <svg {...common}>
        <path d="M20 21a8 8 0 0 0-16 0" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    );
  }

  if (type === "code") {
    return (
      <svg {...common}>
        <path d="m8 9-4 3 4 3" />
        <path d="m16 9 4 3-4 3" />
        <path d="m14 5-4 14" />
      </svg>
    );
  }

  if (type === "project") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="12" rx="1.8" />
        <path d="M8 20h8" />
        <path d="M12 16v4" />
      </svg>
    );
  }

  if (type === "contact") {
    return (
      <svg {...common}>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    );
  }

  if (type === "spotify") {
    return (
      <svg
        className="size-5 shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4c-.2.3-.6.4-.9.2-2.4-1.5-5.4-1.8-8.9-1-.4.1-.7-.1-.8-.5-.1-.3.1-.7.5-.8 3.9-.9 7.2-.5 10 1.1.3.2.4.6.1 1Zm1.2-2.7c-.3.4-.7.5-1.1.3-2.7-1.6-6.8-2.1-10-1.1-.4.1-.8-.1-1-.5-.1-.4.1-.8.5-1 3.7-1.1 8.3-.6 11.4 1.3.4.2.5.7.2 1Zm.1-2.8C14.7 9 9.3 8.8 6.3 9.8c-.5.1-1-.1-1.1-.6-.2-.5.1-1 .6-1.1 3.4-1 9.4-.8 13.2 1.4.5.3.6.8.3 1.3-.3.4-.9.6-1.4.1Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  );
}

function InfoIcon({ type }) {
  const common = {
    className: "size-4 text-white/80",
    viewBox: "0 0 24 24",
    fill: type === "heart" ? "currentColor" : "none",
    stroke: "currentColor",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (type === "crown") {
    return (
      <svg {...common}>
        <path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5Z" />
      </svg>
    );
  }

  if (type === "calendar") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4" />
        <path d="M8 3v4" />
        <path d="M3 11h18" />
      </svg>
    );
  }

  if (type === "map") {
    return (
      <svg {...common}>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15" />
        <path d="M15 6v15" />
      </svg>
    );
  }

  if (type === "message") {
    return (
      <svg {...common}>
        <path d="M21 12a8 8 0 0 1-8 8H7l-4 3v-7a8 8 0 1 1 18-4Z" />
      </svg>
    );
  }

  if (type === "spark") {
    return (
      <svg {...common}>
        <path d="M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5Z" />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg {...common}>
        <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" />
        <rect x="3" y="6" width="18" height="14" rx="2" />
        <path d="M3 12h18" />
      </svg>
    );
  }

  if (type === "mask") {
    return (
      <svg {...common}>
        <path d="M4 6c3 2 5 2 8 0 3 2 5 2 8 0v6c0 5-4 8-8 8s-8-3-8-8Z" />
        <path d="M8 12h.01" />
        <path d="M16 12h.01" />
        <path d="M9 16c2 1 4 1 6 0" />
      </svg>
    );
  }

  if (type === "rocket") {
    return (
      <svg {...common}>
        <path d="M4.5 16.5c-1 1-1.5 3-1.5 4.5 1.5 0 3.5-.5 4.5-1.5" />
        <path d="M9 15 4 10l5-1 6-6c3 0 6 3 6 6l-6 6-1 5Z" />
        <path d="M14 7h.01" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

function Constellation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const interval = 1000 / 60;
    let width = 0;
    let height = 0;
    let points = [];
    let frame = 0;
    let lastPaint = 0;
    let resizeTimer = 0;

    const setup = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(165, Math.max(72, Math.floor((width * height) / 14000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        size: Math.random() * 1.8 + 0.65,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const paint = (time = 0) => {
      ctx.clearRect(0, 0, width, height);

      points.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;

        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;

        const pulse = 0.56 + Math.sin(time / 430 + point.phase) * 0.34;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.16 + pulse * 0.24})`;
        ctx.shadowBlur = 12 * pulse;
        ctx.shadowColor = "rgba(255,255,255,.45)";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const a = points[i];
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);

          if (distance < 145) {
            const alpha = 0.1 * (1 - distance / 145);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    const animate = (time = 0) => {
      if (time - lastPaint >= interval) {
        paint(time);
        lastPaint = time;
      }

      frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
        paint(performance.now());
      }, 120);
    };

    setup();
    paint(performance.now());
    frame = requestAnimationFrame(animate);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-30 pointer-events-none" />;
}

function LeftRail() {
  return (
    <aside className="side-rail fixed inset-y-0 left-0 z-30 hidden w-22 flex-col items-center px-3 py-5 xl:flex">
      <a
        href="#about"
        className="logo-button grid size-12 place-items-center overflow-hidden"
        aria-label="Profile logo"
      >
        <img className="h-full w-full object-cover" src="/logo.png" alt="" />
      </a>

      <nav className="mt-7 grid gap-3">
        {socials.map((item) => (
          <a
            key={item.name}
            href={item.href}
            aria-label={item.name}
            title={item.name}
            className="rail-social grid size-10 place-items-center"
          >
            <SocialIcon type={item.icon} />
          </a>
        ))}
      </nav>

      <span className="rail-signature mt-auto mb-3 font-display">
        x2Eterniz
      </span>
    </aside>
  );
}

function RightRail() {
  const links = [
    ["ABOUT ME", "#about", "user"],
    ["LANGUAGE", "#language", "code"],
    ["PROJECT", "#project", "project"],
    ["MY SPOTIFY", "#spotify", "spotify"],
  ];

  return (
    <aside className="right-command fixed inset-y-0 right-0 z-30 hidden w-[184px] flex-col px-3 py-3 xl:flex">
      <nav className="grid gap-3">
        {links.map(([label, href, icon]) => (
          <a
            key={label}
            href={href}
            className="right-command-link grid min-h-[58px] grid-cols-[30px_1fr] items-center px-3 text-center text-[0.78rem] font-black leading-tight text-white"
          >
            <RailIcon type={icon} />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <span className="mx-auto mt-auto mb-[8.5rem] grid size-16 place-items-center overflow-hidden opacity-95">
        <img className="h-full w-full object-cover" src="/logo.png" alt="" />
      </span>

      <div className="support-widget rounded-xl p-3 text-center">
        <strong className="relative z-10 block font-display text-xl leading-tight text-white">
          SUPPORT
        </strong>
        <strong className="relative z-10 mt-1 block font-display text-lg leading-tight text-white">
          x2ETERNIZ
        </strong>
        <span className="relative z-10 mx-auto my-3 block h-px w-14 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        <p className="relative z-10 text-xs font-black text-zinc-300">Ready to support?</p>
        <span className="relative z-10 mt-3 grid min-h-12 place-items-center rounded-xl bg-white text-sm font-black text-black">
          SOON
        </span>
        <div className="relative z-10 mt-3 grid grid-cols-[1fr_2fr_1fr] items-center gap-2 text-zinc-400">
          <span className="grid size-8 place-items-center rounded-md bg-white/5 text-white/75">
            <RailIcon type="socials" />
          </span>
          <p className="text-xs font-black leading-5">Every donation helps!</p>
          <span className="grid size-8 place-items-center rounded-md bg-white/5 text-white/75">
            <SocialIcon type="discord" />
          </span>
        </div>
      </div>
    </aside>
  );
}

function TopNav({ theme, setTheme, motion, setMotion }) {
  const links = [
    ["ABOUT", "#about"],
    ["LANGUAGE", "#language"],
    ["PROJECT", "#project"],
    ["SPOTIFY", "#spotify"],
  ];
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="top-nav">
      <a href="#about" className="top-brand" aria-label="x2Eterniz home">
        <span className="relative size-[42px] overflow-hidden">
          <img src="/logo.png" alt="" className="h-full w-full object-contain" />
        </span>
        <span>x2Eterniz</span>
      </a>

      <nav className="top-links">
        {links.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className="top-socials">
        {socials.map((item) => (
          <a key={item.name} href={item.href} aria-label={item.name} title={item.name}>
            <SocialIcon type={item.icon} />
          </a>
        ))}
      </div>

      <div className="top-controls" aria-label="Display controls">
        <button
          type="button"
          className="theme-toggle"
          aria-label={`Switch to ${nextTheme} mode`}
          title={`Switch to ${nextTheme} mode`}
          onClick={() => setTheme(nextTheme)}
        >
          <ControlIcon type={theme === "dark" ? "sun" : "moon"} />
        </button>

        <div className="motion-control" aria-label="Motion mode">
          {motionModes.map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={motion === value ? "is-active" : ""}
              aria-pressed={motion === value}
              title={`Motion ${label}`}
              onClick={() => setMotion(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Panel({ id, children, className = "" }) {
  return (
    <section id={id} className={`panel-shell ${className}`}>
      <span className="panel-motion panel-motion-grid" aria-hidden="true" />
      <span className="panel-motion panel-motion-a" aria-hidden="true" />
      <span className="panel-motion panel-motion-b" aria-hidden="true" />
      {children}
    </section>
  );
}

function PanelTitle({ children }) {
  return (
    <header className="mb-8 grid justify-items-center gap-3 text-center">
      <h2 className="section-title font-display text-3xl font-black tracking-[.18em] sm:text-4xl">
        {children}
      </h2>
      <span className="section-title-line" />
    </header>
  );
}

function InfoTile({ label, value, icon }) {
  return (
    <article className="identity-card glow-card min-h-22 p-4">
      <div className="flex items-start justify-between gap-3">
        <InfoIcon type={icon} />
        <span className="font-mono text-[.65rem] font-black uppercase tracking-wider text-white/35">
        {label}
        </span>
      </div>
      <strong className="mt-3 block text-sm leading-5">{value}</strong>
    </article>
  );
}

function BioPill({ children }) {
  return (
    <strong className="bio-pill mx-1 inline-flex min-h-7 items-center px-2.5 text-white">
      {children}
    </strong>
  );
}

function BioLine({ icon, children }) {
  return (
    <p className="flex items-start gap-4 leading-8 text-zinc-200">
      <span className="mt-1 grid size-5 shrink-0 place-items-center">
        <InfoIcon type={icon} />
      </span>
      <span>{children}</span>
    </p>
  );
}

function AvatarCard() {
  return (
    <div className="portrait-card glow-card relative min-h-[390px] overflow-hidden p-0">
      <img
        className="absolute inset-0 h-full w-full object-cover"
        src="/profile-photo.jpg"
        alt="Profile"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15" />
    </div>
  );
}

function LanguageLogo({ name }) {
  const normalized = name.toLowerCase();
  const baseClass = "size-9 shrink-0 drop-shadow-[0_0_16px_rgba(255,255,255,.16)]";

  if (normalized.includes("javascript")) {
    return (
      <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#f7df1e" />
        <path
          d="M14.1 29.7c.8 1.3 1.8 2.2 3.6 2.2 1.5 0 2.4-.7 2.4-1.8V18h3.7v12.2c0 3.8-2.2 5.5-5.5 5.5-3 0-4.7-1.5-5.6-3.4l1.4-2.6Zm11.7-.4c1 1.6 2.3 2.7 4.5 2.7 1.9 0 3.1-.9 3.1-2.2 0-1.5-1.2-2-3.2-2.9l-1.1-.5c-3.2-1.4-5.3-3.1-5.3-6.7 0-3.3 2.5-5.8 6.4-5.8 2.8 0 4.8 1 6.2 3.5l-3 1.9c-.7-1.3-1.5-1.8-3.2-1.8-1.5 0-2.4.9-2.4 2.1 0 1.4.9 2 3 2.9l1.1.5c3.8 1.6 5.9 3.3 5.9 7 0 4-3.1 6.2-7.3 6.2-4.1 0-6.7-1.9-8-4.5l3.3-1.9Z"
          fill="#111"
          transform="scale(.82) translate(1 1)"
        />
      </svg>
    );
  }

  if (normalized.includes("lua")) {
    return (
      <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#000080" />
        <circle cx="27" cy="12" r="5" fill="#fff" />
        <circle cx="20" cy="20" r="8" fill="#fff" opacity=".95" />
        <circle cx="20" cy="20" r="5.5" fill="#000080" />
      </svg>
    );
  }

  if (normalized.includes("html")) {
    return (
      <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
        <path d="M8 4h14l-1.3 27.5L14.8 34 9 31.5Z" fill="#e34f26" />
        <path d="M22 4h10l-1.3 27.5L24.8 34 20 31.5Z" fill="#1572b6" />
        <path d="M12 10h7.8l-.2 4H16l.1 2h3.4l-.5 9-4.1 1.3-4-1.3-.2-4h3.5l.1 1.4.8.3.8-.3.1-3.1h-5.4Z" fill="#fff" />
        <path d="M23 10h5.7l-.3 4H23l-.2 2h5.4l-1 9-4.1 1.3-3.1-1 .2-3.5 2.9.9.9-.3.2-3.1h-3.8Z" fill="#fff" />
      </svg>
    );
  }

  if (normalized.includes("react")) {
    return (
      <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="3.4" fill="#61dafb" />
        <g fill="none" stroke="#61dafb" strokeWidth="2">
          <ellipse cx="20" cy="20" rx="16" ry="6" />
          <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="16" ry="6" transform="rotate(120 20 20)" />
        </g>
      </svg>
    );
  }

  if (normalized.includes("tailwind")) {
    return (
      <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#06141b" />
        <path
          d="M20 12c-4 0-6.5 2-7.5 6 1.5-2 3.3-2.8 5.3-2.2 1.1.3 1.9 1.1 2.8 1.9 1.5 1.5 3.3 3.2 7.4 3.2 4 0 6.5-2 7.5-6-1.5 2-3.3 2.8-5.3 2.2-1.1-.3-1.9-1.1-2.8-1.9C25.9 13.7 24.1 12 20 12Zm-8 8c-4 0-6.5 2-7.5 6 1.5-2 3.3-2.8 5.3-2.2 1.1.3 1.9 1.1 2.8 1.9 1.5 1.5 3.3 3.2 7.4 3.2 4 0 6.5-2 7.5-6-1.5 2-3.3 2.8-5.3 2.2-1.1-.3-1.9-1.1-2.8-1.9C17.9 21.7 16.1 20 12 20Z"
          fill="#38bdf8"
        />
      </svg>
    );
  }

  return (
    <svg className={baseClass} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 3 34.7 11.5v17L20 37 5.3 28.5v-17Z" fill="#5fa04e" />
      <path
        d="M13 26V14h3.3l4.8 7.1V14h3.1v12H21l-4.9-7.2V26Zm13.5.2c-1.6 0-2.9-.4-3.9-1.2l1.1-2.2c.9.6 1.9.9 2.9.9.9 0 1.4-.3 1.4-.9 0-.4-.3-.7-1.1-.9l-1.3-.3c-1.8-.4-2.7-1.4-2.7-3 0-1 .4-1.8 1.2-2.4.8-.6 1.9-.9 3.1-.9 1.3 0 2.5.3 3.5 1l-1.1 2.1c-.8-.5-1.6-.7-2.5-.7-.8 0-1.2.3-1.2.8s.4.7 1.1.9l1.3.3c1.9.4 2.8 1.4 2.8 3 0 1.1-.4 2-1.3 2.6-.8.6-1.9.9-3.3.9Z"
        fill="#fff"
      />
    </svg>
  );
}

function LanguageCard({ name, body, progress }) {
  return (
    <article className="language-card glow-card min-h-40 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <LanguageLogo name={name} />
          <div>
          <h3 className="text-lg font-black">{name}</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-400">{body}</p>
          </div>
        </div>
        <span className="font-mono text-xs font-black text-white/45">{progress}</span>
      </div>
      <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/10">
        <span
          className="block h-full rounded-full bg-gradient-to-r from-white via-zinc-300 to-white"
          style={{ width: progress }}
        />
      </div>
    </article>
  );
}

function ProjectCard({ title, tag, body, image, status, statusTone, tags, accent }) {
  const statusClass =
    statusTone === "red"
      ? "bg-red-500 text-white shadow-[0_0_24px_rgba(239,68,68,.38)]"
      : "bg-emerald-400 text-white shadow-[0_0_24px_rgba(52,211,153,.35)]";

  return (
    <article className="project-card glow-card group flex h-full min-h-[590px] flex-col p-0">
      <div className="project-media relative h-56 shrink-0 overflow-hidden border-b border-white/10">
        {image ? (
          <img
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            src={image}
            alt={title}
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-black">
            <span className="font-display text-4xl font-black tracking-[.22em] text-white/15">
              NONE
            </span>
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-r ${accent} via-black/20 to-black/75`} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,.18),transparent_18rem)]" />
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:34px_34px]" />
        <span className={`status-badge absolute right-4 top-4 px-4 py-2 text-xs font-black ${statusClass}`}>
          {statusTone === "red" ? status : `✓ ${status}`}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="font-mono text-xs font-black uppercase tracking-wider text-white/40">
          {tag}
        </span>
        <h3 className="mt-3 min-h-[4rem] text-2xl font-black leading-tight text-white">
          {title}
        </h3>
        <p className="mt-3 min-h-[6.75rem] leading-7 text-zinc-300">{body}</p>

        <div className="mt-auto flex min-h-8 flex-wrap items-center gap-2 pt-5">
          {tags.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-black text-zinc-300"
            >
              {item}
            </span>
          ))}
        </div>

        <a
          href="#spotify"
          className="mt-6 inline-grid min-h-12 w-[8.5rem] place-items-center rounded-xl bg-white px-6 text-sm font-black text-black transition hover:-translate-y-1 hover:shadow-[0_0_26px_rgba(255,255,255,.24)]"
        >
          VIEW
        </a>
      </div>
    </article>
  );
}

function SpotifyMark({ className = "size-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4c-.2.3-.6.4-.9.2-2.4-1.5-5.4-1.8-8.9-1-.4.1-.7-.1-.8-.5-.1-.3.1-.7.5-.8 3.9-.9 7.2-.5 10 1.1.3.2.4.6.1 1Zm1.2-2.7c-.3.4-.7.5-1.1.3-2.7-1.6-6.8-2.1-10-1.1-.4.1-.8-.1-1-.5-.1-.4.1-.8.5-1 3.7-1.1 8.3-.6 11.4 1.3.4.2.5.7.2 1Zm.1-2.8C14.7 9 9.3 8.8 6.3 9.8c-.5.1-1-.1-1.1-.6-.2-.5.1-1 .6-1.1 3.4-1 9.4-.8 13.2 1.4.5.3.6.8.3 1.3-.3.4-.9.6-1.4.1Z" />
    </svg>
  );
}

function MusicNote({ className = "" }) {
  return (
    <svg
      className={`pointer-events-none absolute size-5 text-white/28 ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9 18.5A3.5 3.5 0 1 1 5.5 15H7V5h12v3H9v10.5Zm10-3A3.5 3.5 0 1 1 15.5 12H17V5h2v10.5Z" />
    </svg>
  );
}

function SpotifyPlaylist() {
  return (
    <div className="spotify-stage">
      <div className="relative z-10 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#050505] p-6 shadow-[inset_0_0_34px_rgba(255,255,255,.035)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,197,94,.18),transparent_16rem),radial-gradient(circle_at_85%_90%,rgba(255,255,255,.09),transparent_12rem)]" />
          <div className="relative z-10">
            <span className="inline-grid size-[3.25rem] place-items-center rounded-full border border-white/15 bg-white/8 text-[#1ed760] shadow-[0_0_28px_rgba(30,215,96,.16)]">
              <SpotifyMark className="size-7" />
            </span>

            <p className="mt-8 font-mono text-xs font-black uppercase tracking-[.28em] text-[#1ed760]">
              Now Playing
            </p>
            <h3 className="mt-3 font-display text-3xl font-black leading-tight text-white">
              x2Eterniz Playlist
            </h3>
            <p className="mt-4 leading-7 text-zinc-400">
              Late night rotation, clean rhythm, and the tracks sitting in my current loop.
            </p>

            <div className="mt-8 flex h-16 items-end gap-2">
              <span className="eq-bar h-7" />
              <span className="eq-bar h-12 [animation-delay:120ms]" />
              <span className="eq-bar h-9 [animation-delay:240ms]" />
              <span className="eq-bar h-14 [animation-delay:360ms]" />
              <span className="eq-bar h-8 [animation-delay:480ms]" />
              <span className="eq-bar h-11 [animation-delay:600ms]" />
            </div>

            <a
              href={spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-white px-5 text-sm font-black text-black transition hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(255,255,255,.2)]"
            >
              <SpotifyMark />
              OPEN IN SPOTIFY
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black p-2 shadow-[0_0_38px_rgba(0,0,0,.45),inset_0_1px_0_rgba(255,255,255,.08)]">
          <iframe
            src={spotifyEmbedUrl}
            width="100%"
            height="430"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="x2Eterniz Spotify playlist"
            className="block rounded-xl"
          />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => getInitialSetting("theme", "dark"));
  const [motion, setMotion] = useState(() => getInitialSetting("motion", "smooth"));

  useEffect(() => {
    const cleanTheme = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = cleanTheme;
    document.documentElement.style.colorScheme = cleanTheme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", cleanTheme === "light" ? "#f8fafc" : "#050505");

    try {
      window.localStorage.setItem("theme", cleanTheme);
    } catch {
      // Ignore storage failures in private browsing.
    }
  }, [theme]);

  useEffect(() => {
    const cleanMotion = motionModes.some(([value]) => value === motion) ? motion : "smooth";
    document.documentElement.dataset.motion = cleanMotion;

    try {
      window.localStorage.setItem("motion", cleanMotion);
    } catch {
      // Ignore storage failures in private browsing.
    }
  }, [motion]);

  return (
    <>
      <TopNav theme={theme} setTheme={setTheme} motion={motion} setMotion={setMotion} />

      <main className="main-stage mx-auto w-[min(1320px,calc(100%-24px))] pb-12 pt-28">
        <Panel id="about" className="hero-panel min-h-[560px] p-5 sm:p-8">
          <PanelTitle>ABOUT ME</PanelTitle>

          <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
            <AvatarCard />

            <div className="grid content-start gap-4">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {infoTiles.map((tile) => (
                  <InfoTile key={tile.label} {...tile} />
                ))}
              </div>

              <article className="bio-card glow-card min-h-44 space-y-3 p-5">
                <BioLine icon="spark">
                  My name is <BioPill>x2Eterniz</BioPill>.
                </BioLine>
                <BioLine icon="briefcase">
                  I work as a <BioPill>Developer</BioPill>,{" "}
                  <BioPill>Graphic Designer</BioPill> and <BioPill>Scripter</BioPill>.
                </BioLine>
                <BioLine icon="mask">
                  I have many names, you can call me <strong>Ruo</strong> or{" "}
                  <strong>Eterniz</strong>, its all the same.
                </BioLine>
                <BioLine icon="rocket">
                  I have many projects in development.
                </BioLine>
              </article>
            </div>
          </div>
        </Panel>

        <div className="scroll-glyph mx-auto my-10 h-5 w-4 animate-bounce bg-white [clip-path:polygon(50%_100%,0_18%,50%_0,100%_18%)]" />

        <Panel id="language" className="language-panel p-5 sm:p-8">
          <PanelTitle>LANGUAGE</PanelTitle>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {languages.map(([name, body, progress]) => (
              <LanguageCard key={name} name={name} body={body} progress={progress} />
            ))}
          </div>
        </Panel>

        <Panel id="project" className="project-panel mt-8 p-5 sm:p-8">
          <PanelTitle>PROJECT</PanelTitle>
          <div className="grid auto-rows-fr gap-4 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Panel>

        <Panel id="spotify" className="spotify-panel mt-8 p-5 sm:p-8">
          <PanelTitle>SPOTIFY PLAYLIST</PanelTitle>
          <p className="mb-6 text-center text-sm font-bold text-zinc-400">
            Currently listening to my favorite tracks
          </p>
          <SpotifyPlaylist />
        </Panel>
      </main>
    </>
  );
}

export default App;
