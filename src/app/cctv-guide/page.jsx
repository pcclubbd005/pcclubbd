
"use client";

import { useState } from "react";

const comparison = [
  ["Camera technology", "Analog HD (TVI / CVI / AHD)", "IP camera"],
  ["Recorder", "DVR / XVR", "NVR"],
  ["Cable", "RG59/RG6 coaxial or UTP + balun", "Cat5e / Cat6 Ethernet"],
  ["Video connector", "BNC", "RJ45"],
  ["Power", "Usually separate 12V DC", "PoE or separate DC power"],
  ["Main topology", "Camera → DVR/XVR", "Camera → PoE switch/NVR"],
  ["Network addressing", "Usually only recorder needs LAN IP", "Each IP camera has a network identity"],
  ["Remote viewing", "Through network-connected recorder", "Through network-connected NVR"],
  ["Existing coax reuse", "Yes", "Only with compatible IP-over-coax equipment"],
  ["Expansion", "Limited by recorder channel support", "Limited by NVR channels, bandwidth and PoE capacity"],
];

const components = [
  {
    name: "DVR / XVR",
    type: "Recorder",
    detail: "Receives analog camera video through BNC inputs, records footage to an HDD and provides local/remote playback.",
    need: "Required for an analog camera system.",
  },
  {
    name: "NVR",
    type: "Recorder",
    detail: "Receives IP camera streams over Ethernet and records them to an HDD. It may have built-in PoE ports.",
    need: "Required for an IP camera system.",
  },
  {
    name: "Video balun pair",
    type: "Analog transmission",
    detail: "Converts the analog camera's unbalanced video connection to balanced transmission over a twisted pair in UTP cable. One unit is installed at each end.",
    need: "Used when transmitting compatible analog video over Cat5e/Cat6 instead of coax.",
  },
  {
    name: "PoE switch",
    type: "IP networking and power",
    detail: "Connects IP cameras and supplies power through Ethernet. Check PoE standard, per-port output, total power budget and uplink capacity.",
    need: "Required if the NVR does not have enough built-in PoE ports or if cameras are connected through a separate LAN.",
  },
  {
    name: "PoE injector",
    type: "IP power",
    detail: "Adds PoE power to an Ethernet connection for a compatible camera. It is normally used for an individual device rather than replacing an 8-port PoE switch.",
    need: "Optional; useful for a small number of cameras.",
  },
  {
    name: "PoE extender",
    type: "Long-distance IP transmission",
    detail: "Extends a compatible Ethernet/PoE link. Some models are powered by the upstream PoE source; others need local power. Check the exact model's limits.",
    need: "Optional; used when a camera is too far from the switch.",
  },
  {
    name: "Active / passive video balun",
    type: "Analog transmission",
    detail: "Passive pairs are commonly used for shorter compatible runs. Active transmitter/receiver pairs can support longer distances, but must be matched and follow manufacturer limits.",
    need: "Optional; only for analog video over UTP.",
  },
  {
    name: "12V DC power supply",
    type: "Camera power",
    detail: "Supplies the required DC voltage to analog cameras or non-PoE IP cameras. Size it for the combined camera load and cable voltage drop.",
    need: "Usually required for analog systems unless using compatible PoC equipment.",
  },
  {
    name: "Surveillance HDD",
    type: "Storage",
    detail: "Designed for continuous video recording. Confirm recorder compatibility, supported capacity and retention requirements.",
    need: "Required for local recording.",
  },
  {
    name: "UPS",
    type: "Power backup",
    detail: "Keeps the recorder, PoE switch, router and other essential equipment running during short power interruptions. Runtime depends on total load and battery condition.",
    need: "Strongly recommended in Bangladesh.",
  },
  {
    name: "Surge protection and earthing",
    type: "Electrical protection",
    detail: "Appropriate protection for outdoor cable routes, power inputs and network lines helps reduce damage from electrical surges. Installation must follow local electrical safety practices.",
    need: "Strongly recommended, especially for outdoor cameras.",
  },
  {
    name: "HDMI / VGA monitor",
    type: "Display",
    detail: "Displays the recorder's live camera grid and playback locally.",
    need: "Optional if the system is monitored from a computer or mobile device instead.",
  },
  {
    name: "Router / internet connection",
    type: "Remote access",
    detail: "Connects the recorder or camera LAN to the network for authorized remote viewing, alerts and administration.",
    need: "Required for internet-based remote viewing, not for local recording.",
  },
];

const accessories = [
  {
    name: "BNC connector",
    use: "Terminates coaxial video cable for analog camera and DVR/XVR connections.",
    system: "DVR/XVR",
  },
  {
    name: "DC jack / power connector",
    use: "Connects a compatible 12V DC supply to a camera.",
    system: "Usually DVR/XVR",
  },
  {
    name: "RJ45 connector",
    use: "Terminates Ethernet cable for IP camera networking and PoE.",
    system: "NVR / IP",
  },
  {
    name: "RJ45 video balun",
    use: "Provides a twisted-pair connection for analog video. It is not an Ethernet port and must connect to a matching balun at the other end.",
    system: "DVR/XVR over UTP",
  },
  {
    name: "BNC-to-RJ45 balun",
    use: "Converts the BNC video interface to a twisted-pair terminal/RJ45-style connection for analog transmission. It does not create an IP network.",
    system: "DVR/XVR over UTP",
  },
  {
    name: "HDMI cable",
    use: "Connects the recorder to a monitor or television.",
    system: "Both",
  },
  {
    name: "Cat5e / Cat6 cable",
    use: "Used for Ethernet networking, PoE and, with the correct balun pair, analog video transmission.",
    system: "Both, for different purposes",
  },
  {
    name: "RG59 / RG6 coaxial cable",
    use: "Carries analog video from a camera to the recorder. Use suitable cable and connectors for the camera format and run.",
    system: "DVR/XVR",
  },
];

const plans = {
  xvr: {
    title: "8-camera analog HD system",
    subtitle: "Suitable when using TVI, CVI or AHD cameras and an XVR with matching inputs.",
    steps: [
      "Camera 1–8 → individual coaxial cable runs or UTP video balun pairs.",
      "Coaxial cable → BNC connectors → XVR video inputs 1–8.",
      "For UTP: camera BNC → balun → twisted pair → balun → XVR BNC input.",
      "Camera power → suitable 12V DC distribution supply, unless using compatible PoC.",
      "XVR → surveillance HDD → HDMI/VGA monitor.",
      "XVR LAN port → router → internet for authorized remote viewing.",
      "UPS → XVR, monitor (if required), router and camera power supply.",
    ],
    items: [
      "8 × compatible analog HD cameras",
      "1 × 8-channel XVR (or higher channel count)",
      "8 × coaxial cable runs OR 8 × matched balun pairs",
      "BNC connectors and suitable cable accessories",
      "12V DC camera power supply/distribution",
      "1 × compatible surveillance HDD",
      "1 × HDMI/VGA monitor (optional)",
      "1 × router/network connection",
      "1 × suitable UPS",
      "Surge protection and proper earthing",
    ],
  },
  nvr: {
    title: "8-camera IP PoE system",
    subtitle: "Recommended for a new structured-cabling installation.",
    steps: [
      "Camera 1–8 → individual Cat5e/Cat6 Ethernet cable runs.",
      "Option A: cameras → built-in PoE ports on a PoE NVR.",
      "Option B: cameras → 8-port or larger PoE switch → NVR LAN port.",
      "NVR → surveillance HDD → HDMI/VGA monitor.",
      "NVR LAN port → router → internet for authorized remote viewing.",
      "UPS → NVR, PoE switch (if separate), router and monitor if required.",
      "Configure camera passwords, IP settings, recording schedules and time synchronization.",
    ],
    items: [
      "8 × compatible IP cameras with PoE support",
      "1 × 8-channel NVR (or 16-channel for expansion)",
      "Built-in PoE NVR OR suitable PoE switch",
      "Cat5e/Cat6 cable and RJ45 connectors",
      "1 × compatible surveillance HDD",
      "1 × HDMI/VGA monitor (optional)",
      "1 × router/network connection",
      "1 × suitable UPS",
      "Surge protection and proper earthing",
    ],
  },
};

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-7">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-cable">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function Flow({ items }) {
  return (
    <div className="flex flex-col items-stretch gap-2">
      {items.map((item, index) => (
        <div key={item} className="flex flex-col items-center">
          <div className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm">
            {item}
          </div>
          {index !== items.length - 1 && (
            <span className="py-1 text-xl font-bold text-cable">↓</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function CCTVGuidePage() {
  const [activePlan, setActivePlan] = useState("nvr");
  const [activeTab, setActiveTab] = useState("comparison");
  const plan = plans[activePlan];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* HERO */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-16 text-white md:py-24">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cable/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cable">
            PC Club BD · CCTV & Surveillance Solutions
          </p>
          <h1 className="max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            DVR vs NVR: Build an 8-Camera CCTV System
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
            Understand analog and IP cameras, recorders, video baluns, PoE
            switches, cable types, power, storage, network connectivity and
            installation requirements before designing a surveillance system.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#comparison"
              className="rounded-lg bg-cable px-5 py-3 text-sm font-bold text-slate-950 transition hover:brightness-110"
            >
              Compare systems
            </a>
            <a
              href="#8-camera-design"
              className="rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              View 8-camera designs
            </a>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["08", "Camera example"],
              ["2", "Core system types"],
              ["13+", "Key components explained"],
              ["BD", "Bangladesh installation context"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="text-3xl font-black text-cable">{value}</div>
                <div className="mt-1 text-sm text-slate-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NAVIGATION */}
      <div className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 text-sm font-semibold">
          {[
            ["comparison", "DVR vs NVR"],
            ["components", "Components"],
            ["baluns", "Baluns & adapters"],
            ["design", "8-camera design"],
            ["checklist", "Installation checklist"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id);
                document.getElementById(id === "design" ? "8-camera-design" : id)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className={`whitespace-nowrap rounded-lg px-4 py-2 transition ${
                activeTab === id
                  ? "bg-slate-950 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* COMPARISON */}
      <section id="comparison" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-16">
        <SectionTitle
          eyebrow="01 · Core technologies"
          title="DVR/XVR vs NVR"
          description="Both systems record surveillance video, but their cameras, transmission methods, power arrangements and network architecture are different."
        />
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-5 py-4">Feature</th>
                <th className="px-5 py-4">DVR / XVR</th>
                <th className="px-5 py-4">NVR</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([feature, analog, ip], i) => (
                <tr key={feature} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                  <th className="px-5 py-4 font-bold text-slate-800">{feature}</th>
                  <td className="px-5 py-4 leading-6 text-slate-600">{analog}</td>
                  <td className="px-5 py-4 leading-6 text-slate-600">{ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h3 className="font-extrabold text-amber-950">Choose DVR/XVR when</h3>
            <p className="mt-2 text-sm leading-7 text-amber-900">
              The site already has usable coaxial cable, existing analog cameras
              or a requirement to retain an analog HD installation.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <h3 className="font-extrabold text-emerald-950">Choose NVR when</h3>
            <p className="mt-2 text-sm leading-7 text-emerald-900">
              You are building a new system and want IP networking, PoE
              cabling, easier network expansion and IP-camera features.
            </p>
          </div>
        </div>
      </section>

      {/* COMPONENTS */}
      <section id="components" className="scroll-mt-20 bg-white px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="02 · Equipment knowledge"
            title="Every component explained"
            description="These are the devices, accessories and infrastructure elements you may need when designing, installing or troubleshooting CCTV systems."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((item, index) => (
              <article key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-cable hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-lg bg-slate-950 px-3 py-1 text-xs font-bold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-cable/15 px-3 py-1 text-xs font-bold text-slate-700">
                    {item.type}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-950">{item.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-bold leading-5 text-slate-800">
                  {item.need}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BALUNS */}
      <section id="baluns" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-16">
        <SectionTitle
          eyebrow="03 · Transmission accessories"
          title="Video balun, RJ45, PoE and other adapters"
          description="The connector shape can be misleading. An RJ45-style balun is not the same thing as an Ethernet network connection."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-extrabold text-slate-950">Analog video over UTP</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              A balun pair allows a compatible analog HD video signal to travel
              over a twisted pair in Cat5e/Cat6 cable. It does not convert the
              camera into an IP camera.
            </p>
            <div className="mt-6">
              <Flow items={[
                "Analog HD camera (BNC)",
                "Balun at camera end",
                "One twisted pair in UTP cable",
                "Matching balun at recorder end",
                "BNC input on DVR/XVR",
              ]} />
            </div>
            <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              <strong>Power warning:</strong> A normal passive video balun pair
              carries video only. Run separate power wiring unless using a
              purpose-built compatible video-and-power balun solution.
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-extrabold text-slate-950">IP camera over PoE</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              A PoE Ethernet connection carries IP data and compatible DC
              power over the same network cable.
            </p>
            <div className="mt-6">
              <Flow items={[
                "IP camera with PoE",
                "Cat5e/Cat6 Ethernet cable",
                "PoE switch or PoE NVR port",
                "NVR / LAN network",
                "Recording HDD and monitor",
              ]} />
            </div>
            <div className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
              <strong>Compatibility warning:</strong> Check the camera and
              switch/NVR PoE standards, power budget and port output. An
              ordinary non-PoE switch does not power a PoE camera.
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-5 py-4">Accessory / connector</th>
                <th className="px-5 py-4">What it does</th>
                <th className="px-5 py-4">System</th>
              </tr>
            </thead>
            <tbody>
              {accessories.map((item, i) => (
                <tr key={item.name} className={i % 2 ? "bg-slate-50" : ""}>
                  <th className="px-5 py-4 font-bold">{item.name}</th>
                  <td className="px-5 py-4 leading-6 text-slate-600">{item.use}</td>
                  <td className="px-5 py-4 text-slate-600">{item.system}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h4 className="font-extrabold">PoE extender</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Extends a compatible IP/PoE Ethernet link. It is not a video
              balun and does not convert analog video.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h4 className="font-extrabold">Media converter</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Converts Ethernet electrical signaling to optical fiber and
              back. Use compatible fiber, optics and power arrangements.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h4 className="font-extrabold">HDMI over Cat6 extender</h4>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Extends the recorder's display output to a remote monitor. It
              does not connect cameras to the NVR.
            </p>
          </div>
        </div>
      </section>

      {/* 8 CAMERA DESIGN */}
      <section id="8-camera-design" className="scroll-mt-20 bg-slate-950 px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="04 · Practical system design"
            title="Build an 8-camera CCTV system"
            description="Select a system to see its connection sequence and equipment checklist. These are typical layouts; final selection depends on camera compatibility, cable routes, distance, power and recording requirements."
          />
          <div className="mb-8 flex flex-wrap gap-3">
            <button
              onClick={() => setActivePlan("nvr")}
              className={`rounded-lg px-5 py-3 text-sm font-bold ${
                activePlan === "nvr" ? "bg-cable text-slate-950" : "border border-white/20 text-white"
              }`}
            >
              IP camera + NVR
            </button>
            <button
              onClick={() => setActivePlan("xvr")}
              className={`rounded-lg px-5 py-3 text-sm font-bold ${
                activePlan === "xvr" ? "bg-cable text-slate-950" : "border border-white/20 text-white"
              }`}
            >
              Analog camera + XVR
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-extrabold">{plan.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{plan.subtitle}</p>
              <div className="mt-6 rounded-2xl bg-white p-5 text-slate-900">
                <h4 className="mb-4 font-extrabold">Connection sequence</h4>
                <Flow items={plan.steps} />
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-extrabold">Equipment checklist</h3>
              <p className="mt-2 text-sm text-slate-300">
                Typical components for eight cameras; verify specifications
                before installation.
              </p>
              <ul className="mt-6 space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-200">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cable text-xs font-black text-slate-950">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BANGLADESH CONTEXT */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionTitle
          eyebrow="05 · Bangladesh installation considerations"
          title="Plan for real site conditions"
          description="A good design considers building layout, outdoor exposure, power reliability, cable routes and remote access—not just the recorder and cameras."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["Power interruptions", "Use a properly sized UPS for the recorder, PoE switch, router and essential camera power. Estimate runtime from actual load."],
            ["Lightning and surges", "Outdoor camera cables can introduce surges. Use suitable protection, bonding and earthing designed for the site."],
            ["Outdoor installation", "Choose suitable IP-rated cameras, weatherproof junction boxes, glands and protected cable routes."],
            ["Cable distance", "Plan each route separately. Standard Ethernet copper links are normally designed around a 100 m channel. Longer links need a suitable engineered solution."],
            ["Humidity and heat", "Use suitable enclosures, ventilation and installation locations. Avoid placing the recorder in a hot, damp or dusty area."],
            ["Remote viewing", "Use strong unique passwords, updated firmware and secure vendor-supported remote access. Avoid exposing recorder ports directly to the public internet."],
            ["Recording retention", "Choose HDD capacity from camera bitrate, recording hours, number of days and motion/continuous recording settings."],
            ["Network capacity", "Check total camera bitrate, NVR incoming bandwidth, switch uplink speed and router/LAN capacity."],
            ["Installation quality", "Label both ends of cables, test every run, document IP addresses and keep a camera/channel map for maintenance."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="font-extrabold text-slate-950">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* INSTALLATION CHECKLIST */}
      <section id="checklist" className="scroll-mt-20 bg-white px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="06 · Before installation"
            title="Professional site survey checklist"
            description="Use this checklist before preparing a final bill of materials or starting installation."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <h3 className="mb-4 text-lg font-extrabold">Site and camera planning</h3>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "Mark all 8 camera positions on a floor plan.",
                  "Identify indoor and outdoor camera locations.",
                  "Confirm required image detail and field of view.",
                  "Measure actual cable routes, not straight-line distances.",
                  "Identify existing coaxial or Ethernet cable that can be reused.",
                  "Locate recorder, monitor, router and power points.",
                  "Plan cable protection, conduit and junction boxes.",
                ].map((item) => <li key={item}>□ {item}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6">
              <h3 className="mb-4 text-lg font-extrabold">Technical verification</h3>
              <ul className="space-y-3 text-sm leading-6 text-slate-700">
                {[
                  "Confirm camera format and recorder compatibility.",
                  "Confirm recorder channel count and incoming bandwidth.",
                  "Calculate PoE port power and total switch power budget.",
                  "Calculate HDD capacity and retention period.",
                  "Check UPS load and required backup runtime.",
                  "Test night vision, focus, recording and playback.",
                  "Set unique passwords, correct time and secure remote access.",
                  "Label cables, channels and network ports.",
                ].map((item) => <li key={item}>□ {item}</li>)}
              </ul>
            </div>
          </div>
          <div className="mt-8 rounded-2xl border border-cable/40 bg-cable/10 p-6">
            <h3 className="text-lg font-extrabold text-slate-950">PC Club BD — CCTV system design</h3>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">
              Need an 8-camera DVR, XVR or IP camera/NVR solution? PC Club BD
              can help with site assessment, camera placement, cabling,
              recording storage, networking, installation and maintenance.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/contact" className="rounded-lg bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800">
                Contact PC Club BD
              </a>
              <a href="/services" className="rounded-lg border border-slate-400 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-white">
                View services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NOTES */}
      <footer className="border-t border-slate-200 bg-slate-50 px-5 py-8">
        <div className="mx-auto max-w-7xl">
          <h3 className="font-extrabold text-slate-900">Technical notes and references</h3>
          <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-600">
            <li>
              Hikvision NVR documentation: PoE port distance modes and cable
              requirements.{" "}
              <a className="font-bold text-cable underline" href="https://assets.hikvision.com/prd/normal/all/doc/m000158522/UD39811B-B_Network-Video-Recorder_User-Manual_V5.04.000_20260518.pdf" target="_blank" rel="noreferrer">Read manual</a>
            </li>
            <li>
              Dahua: PoE, XVR and IP camera plug-and-play technologies.{" "}
              <a className="font-bold text-cable underline" href="https://www.dahuasecurity.com/products/key-technologies/5e/22" target="_blank" rel="noreferrer">Read technology overview</a>
            </li>
            <li>
              Dahua ePoE: long-distance IP transmission and IP-over-coax solutions.{" "}
              <a className="font-bold text-cable underline" href="https://www.dahuatech.com/in/products/key-technologies/ePoE" target="_blank" rel="noreferrer">Read ePoE overview</a>
            </li>
          </ul>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            This guide describes common system architectures. Actual cable
            distances, PoE power, camera compatibility, storage and protection
            requirements depend on the exact equipment models and installation
            conditions. Electrical work and earthing should be completed by
            qualified personnel.
          </p>
          <p className="mt-5 text-xs font-semibold text-slate-500">
            © {new Date().getFullYear()} PC Club BD · CCTV & Networking Guide
          </p>
        </div>
      </footer>
    </main>
  );
}
