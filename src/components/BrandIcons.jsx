import React from "react";

export function LinkedInIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function ProjectIllustration({ type }) {
  if (type === "enterprise") {
    return (
      <svg viewBox="0 0 400 210" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="entGrad" x1="0" y1="0" x2="400" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081224" />
            <stop offset="100%" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>
        <rect width="400" height="210" fill="url(#entGrad)" />
        <rect x="26" y="24" width="348" height="162" rx="14" fill="#0F1F3D" stroke="#60A5FA" strokeOpacity="0.32" />
        {/* Sidebar / RBAC nav */}
        <rect x="40" y="38" width="66" height="134" rx="8" fill="#13294B" stroke="#38BDF8" strokeOpacity="0.25" />
        <rect x="48" y="50" width="50" height="10" rx="5" fill="#38BDF8" fillOpacity="0.9" />
        <rect x="48" y="70" width="44" height="7" rx="3.5" fill="#94A3B8" fillOpacity="0.7" />
        <rect x="48" y="85" width="48" height="7" rx="3.5" fill="#60A5FA" fillOpacity="0.7" />
        <rect x="48" y="100" width="40" height="7" rx="3.5" fill="#94A3B8" fillOpacity="0.6" />
        <rect x="48" y="142" width="50" height="18" rx="6" fill="#2563EB" fillOpacity="0.45" stroke="#60A5FA" strokeOpacity="0.5" />
        {/* Workflow grid + SAP barcode module */}
        <rect x="120" y="38" width="144" height="64" rx="8" fill="#16294E" stroke="#60A5FA" strokeOpacity="0.25" />
        <rect x="132" y="50" width="76" height="8" rx="4" fill="#E2E8F0" fillOpacity="0.9" />
        <rect x="132" y="66" width="120" height="8" rx="4" fill="#60A5FA" fillOpacity="0.45" />
        <rect x="132" y="80" width="96" height="8" rx="4" fill="#38BDF8" fillOpacity="0.45" />
        <rect x="120" y="112" width="240" height="60" rx="8" fill="#16294E" stroke="#38BDF8" strokeOpacity="0.28" />
        {/* Barcode bars */}
        <rect x="134" y="126" width="4" height="32" fill="#E2E8F0" />
        <rect x="142" y="126" width="2" height="32" fill="#E2E8F0" />
        <rect x="148" y="126" width="6" height="32" fill="#E2E8F0" />
        <rect x="158" y="126" width="3" height="32" fill="#E2E8F0" />
        <rect x="165" y="126" width="5" height="32" fill="#E2E8F0" />
        <rect x="174" y="126" width="2" height="32" fill="#E2E8F0" />
        <rect x="180" y="126" width="6" height="32" fill="#E2E8F0" />
        <rect x="202" y="130" width="88" height="8" rx="4" fill="#38BDF8" />
        <rect x="202" y="145" width="124" height="8" rx="4" fill="#94A3B8" fillOpacity="0.7" />
        {/* SAP / Syncfusion badge */}
        <rect x="276" y="38" width="84" height="64" rx="8" fill="#1D4ED8" fillOpacity="0.35" stroke="#38BDF8" strokeOpacity="0.45" />
        <circle cx="318" cy="64" r="14" fill="#38BDF8" fillOpacity="0.3" stroke="#60A5FA" strokeWidth="2" />
        <rect x="294" y="86" width="48" height="6" rx="3" fill="#E2E8F0" fillOpacity="0.85" />
      </svg>
    );
  }

  if (type === "ecommerce") {
    return (
      <svg viewBox="0 0 400 210" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="ecomGrad" x1="0" y1="0" x2="400" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A1628" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
        <rect width="400" height="210" fill="url(#ecomGrad)" />
        <rect x="28" y="24" width="344" height="162" rx="14" fill="#0F1F3D" stroke="#60A5FA" strokeOpacity="0.3" />
        <rect x="44" y="40" width="90" height="12" rx="6" fill="#38BDF8" fillOpacity="0.85" />
        <rect x="282" y="38" width="74" height="16" rx="8" fill="#1E3A8A" stroke="#60A5FA" strokeOpacity="0.4" />
        <rect x="44" y="68" width="94" height="98" rx="10" fill="#16294E" stroke="#60A5FA" strokeOpacity="0.22" />
        <rect x="54" y="78" width="74" height="44" rx="6" fill="#2563EB" fillOpacity="0.35" />
        <rect x="54" y="132" width="54" height="8" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
        <rect x="54" y="146" width="38" height="8" rx="4" fill="#60A5FA" />
        <rect x="153" y="68" width="94" height="98" rx="10" fill="#16294E" stroke="#60A5FA" strokeOpacity="0.22" />
        <rect x="163" y="78" width="74" height="44" rx="6" fill="#0EA5E9" fillOpacity="0.3" />
        <rect x="163" y="132" width="58" height="8" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
        <rect x="163" y="146" width="40" height="8" rx="4" fill="#38BDF8" />
        <rect x="262" y="68" width="94" height="98" rx="10" fill="#16294E" stroke="#60A5FA" strokeOpacity="0.22" />
        <rect x="272" y="78" width="74" height="44" rx="6" fill="#1D4ED8" fillOpacity="0.4" />
        <rect x="272" y="132" width="52" height="8" rx="4" fill="#E2E8F0" fillOpacity="0.85" />
        <rect x="272" y="146" width="44" height="8" rx="4" fill="#60A5FA" />
      </svg>
    );
  }

  if (type === "backend") {
    return (
      <svg viewBox="0 0 400 210" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="backGrad" x1="0" y1="0" x2="400" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#081224" />
            <stop offset="100%" stopColor="#0F2D5C" />
          </linearGradient>
        </defs>
        <rect width="400" height="210" fill="url(#backGrad)" />
        <rect x="36" y="34" width="110" height="142" rx="12" fill="#0F1F3D" stroke="#60A5FA" strokeOpacity="0.35" />
        <rect x="52" y="54" width="78" height="10" rx="5" fill="#38BDF8" />
        <rect x="52" y="76" width="60" height="8" rx="4" fill="#94A3B8" fillOpacity="0.7" />
        <rect x="52" y="94" width="70" height="8" rx="4" fill="#94A3B8" fillOpacity="0.5" />
        <rect x="52" y="124" width="78" height="28" rx="8" fill="#1D4ED8" fillOpacity="0.45" stroke="#60A5FA" strokeOpacity="0.5" />
        <path d="M146 105H186" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="5 4" />
        <rect x="186" y="50" width="84" height="110" rx="12" fill="#13294B" stroke="#38BDF8" strokeOpacity="0.45" />
        <circle cx="228" cy="88" r="18" fill="#2563EB" fillOpacity="0.35" stroke="#60A5FA" strokeWidth="2" />
        <rect x="204" y="122" width="48" height="10" rx="5" fill="#E2E8F0" fillOpacity="0.85" />
        <path d="M270 105H304" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="5 4" />
        <ellipse cx="334" cy="70" rx="30" ry="12" fill="#1D4ED8" fillOpacity="0.5" stroke="#60A5FA" />
        <path d="M304 70V138C304 144.6 317.4 150 334 150C350.6 150 364 144.6 364 138V70" stroke="#60A5FA" fill="#13294B" fillOpacity="0.8" />
        <ellipse cx="334" cy="104" rx="30" ry="10" stroke="#60A5FA" strokeOpacity="0.45" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 210" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="aiGrad" x1="0" y1="0" x2="400" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0A1628" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      <rect width="400" height="210" fill="url(#aiGrad)" />
      <rect x="34" y="24" width="332" height="162" rx="14" fill="#0F1F3D" stroke="#38BDF8" strokeOpacity="0.32" />
      <rect x="54" y="46" width="170" height="32" rx="12" fill="#16294E" stroke="#60A5FA" strokeOpacity="0.28" />
      <rect x="68" y="58" width="110" height="8" rx="4" fill="#CBD5E1" />
      <rect x="152" y="92" width="194" height="36" rx="12" fill="#1D4ED8" fillOpacity="0.5" stroke="#38BDF8" strokeOpacity="0.45" />
      <rect x="168" y="106" width="142" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
      <rect x="54" y="142" width="234" height="26" rx="8" fill="#0A1628" stroke="#475569" />
      <rect x="298" y="142" width="48" height="26" rx="8" fill="#0284C7" />
    </svg>
  );
}
