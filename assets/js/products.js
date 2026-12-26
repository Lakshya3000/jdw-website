// ===== Jayash Digital World (JDW) — Multi-Brand Product Catalog =====
// Separated cleanly across Cybernetyx, LG, and MAXHUB.

const brandInfo = {
  Cybernetyx: {
    name: "Cybernetyx",
    tagline: "AI-Enabled Interactive Intelligence for Smart Classrooms & Boardrooms",
    intro: "Cybernetyx engineers AI-powered interactive flat panels, optical touch sensors, and the BrightClass ecosystem designed for engaging teaching, hybrid lectures, and collaborative workspaces."
  },
  LG: {
    name: "LG",
    tagline: "Enterprise Commercial Displays, UHD Digital Signage & Interactive CreateBoards",
    intro: "LG Business Solutions delivers 24/7 commercial-grade UHD digital signage, ultra-slim video walls, LED displays, and webOS-powered interactive CreateBoards built for high-brightness reliability."
  },
  MAXHUB: {
    name: "MAXHUB",
    tagline: "Integrated Commercial Display & Unified Communications (UC) Ecosystem",
    intro: "MAXHUB combines 4K interactive flat panels, all-in-one direct-view LED walls, and AI-framed video conferencing bars into a unified collaboration suite for executive boardrooms and auditoriums."
  }
};

function getProductSvg(type, accentColor) {
  const accent = accentColor || "#22A384";
  if (type === "panel") {
    return `<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="18" width="268" height="154" rx="10" fill="#071915" stroke="#5EEAD4" stroke-opacity="0.45" stroke-width="2.5"/>
      <rect x="36" y="28" width="248" height="134" rx="5" fill="#10362D"/>
      <rect x="48" y="42" width="136" height="84" rx="6" fill="#184E41" stroke="${accent}" stroke-width="1.5"/>
      <rect x="196" y="42" width="76" height="38" rx="6" fill="#184E41"/>
      <rect x="196" y="88" width="76" height="38" rx="6" fill="#184E41"/>
      <rect x="48" y="136" width="224" height="14" rx="4" fill="#0A241E"/>
      <circle cx="160" cy="143" r="3" fill="#5EEAD4"/>
      <rect x="128" y="172" width="64" height="8" rx="3" fill="#2A5E51"/>
      <rect x="104" y="180" width="112" height="6" rx="3" fill="#1B463B"/>
    </svg>`;
  }
  if (type === "signage") {
    return `<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="16" width="232" height="146" rx="8" fill="#071915" stroke="#5EEAD4" stroke-opacity="0.45" stroke-width="2.5"/>
      <rect x="52" y="24" width="216" height="130" rx="4" fill="#0F352C"/>
      <path d="M52 122 L115 74 L168 106 L220 58 L268 96 L268 154 L52 154 Z" fill="${accent}" fill-opacity="0.35"/>
      <rect x="66" y="38" width="90" height="12" rx="4" fill="#5EEAD4" fill-opacity="0.7"/>
      <rect x="66" y="58" width="60" height="8" rx="3" fill="#C2D8D1" fill-opacity="0.5"/>
      <rect x="135" y="162" width="50" height="18" fill="#1B463B"/>
      <rect x="108" y="178" width="104" height="7" rx="3" fill="#2A5E51"/>
    </svg>`;
  }
  if (type === "videobar") {
    return `<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="74" width="252" height="52" rx="26" fill="#081C17" stroke="#5EEAD4" stroke-opacity="0.55" stroke-width="2.5"/>
      <rect x="52" y="88" width="68" height="24" rx="12" fill="#153E34"/>
      <rect x="200" y="88" width="68" height="24" rx="12" fill="#153E34"/>
      <circle cx="160" cy="100" r="18" fill="#10322A" stroke="${accent}" stroke-width="2.5"/>
      <circle cx="160" cy="100" r="9" fill="#061410" stroke="#5EEAD4" stroke-width="1.5"/>
      <circle cx="163" cy="97" r="2.5" fill="#5EEAD4"/>
      <rect x="132" y="132" width="56" height="8" rx="4" fill="#2A5E51"/>
    </svg>`;
  }
  if (type === "ledwall") {
    return `<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="24" width="276" height="148" rx="6" fill="#061813" stroke="#5EEAD4" stroke-opacity="0.5" stroke-width="2"/>
      <g stroke="#1D5446" stroke-width="1">
        <rect x="30" y="32" width="86" height="66" fill="#10362D"/>
        <rect x="117" y="32" width="86" height="66" fill="#133F35"/>
        <rect x="204" y="32" width="86" height="66" fill="#10362D"/>
        <rect x="30" y="99" width="86" height="66" fill="#133F35"/>
        <rect x="117" y="99" width="86" height="66" fill="#185144"/>
        <rect x="204" y="99" width="86" height="66" fill="#133F35"/>
      </g>
      <circle cx="160" cy="98" r="28" fill="${accent}" fill-opacity="0.28" stroke="#5EEAD4" stroke-width="2"/>
      <path d="M153 88 L173 98 L153 108 Z" fill="#5EEAD4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="64" y="26" width="192" height="136" rx="14" fill="#0A241E" stroke="#5EEAD4" stroke-width="2"/>
    <circle cx="160" cy="94" r="34" fill="#184E41" stroke="${accent}" stroke-width="2.5"/>
    <circle cx="160" cy="94" r="14" fill="#5EEAD4"/>
  </svg>`;
}

const products = [
  // ================= CYBERNETYX (4) =================
  {
    id: "cnx-eyeris-a10",
    brand: "Cybernetyx",
    category: "Interactive Flat Panels",
    name: "Cybernetyx EyeRIS A10 Interactive Flat Panel",
    featured: true,
    visualType: "panel",
    accent: "#22A384",
    shortDescription: "AI-enabled 4K UHD classroom display with PixelTouch optical sensing and built-in BrightClass teaching suite.",
    description: "Engineered for smart classrooms and coaching institutes, the EyeRIS A10 combines ultra-responsive optical touch with AI lesson generation, STEM experimentation tools, and cloud-synced BrightClass apps.",
    highlights: ["4K UHD 450 Nits", "PixelTouch Optical", "BrightClass AI Suite"],
    specs: {
      "Display Resolution": "3840 × 2160 (4K UHD) Anti-Glare",
      "Available Sizes": "65\" / 75\" / 86\"",
      "Brightness & Viewing Angle": "450 nits | 179° Ultra-Wide",
      "Touch Technology": "PixelTouch Optical Touch (Zero-Lag Gestures & Hover)",
      "Operating System": "EyeRIS OS + BrightClass Teach, Learn & Parent Apps",
      "Wireless Casting": "Up to 4 simultaneous student/faculty screens",
      "Protection": "Active cooling system + built-in voltage stabilizer circuit"
    }
  },
  {
    id: "cnx-eyeris-pro",
    brand: "Cybernetyx",
    category: "Interactive Flat Panels",
    name: "Cybernetyx EyeRIS Pro 4K Smart Board",
    featured: false,
    visualType: "panel",
    accent: "#2DD4BF",
    shortDescription: "Flagship dual-OS interactive panel with integrated 4K AI camera, 8-mic array, and hybrid lecture recording.",
    description: "Built for universities, hybrid classrooms, and executive training centers. Features instant one-tap lecture capture, AI speaker tracking, and seamless switching between Android and OPS Windows.",
    highlights: ["Dual OS (Android + OPS)", "4K AI Camera", "8-Mic Array"],
    specs: {
      "Display Resolution": "4K UHD Zero-Bonded Toughened Glass (7H)",
      "Available Sizes": "75\" / 86\" / 98\"",
      "Camera & Audio": "Integrated 4K AI Tracking Camera + 8-Array Far-Field Mics",
      "Speakers": "2 × 20W Front-Facing + 20W Subwoofer",
      "Connectivity": "Full-Function USB-C (65W PD), HDMI 2.0, OPS Slot, Wi-Fi 6",
      "Hybrid Teaching": "One-touch lecture recording & live classroom streaming"
    }
  },
  {
    id: "cnx-galileo-one",
    brand: "Cybernetyx",
    category: "Video Conferencing",
    name: "Cybernetyx Galileo ONE All-in-One UC Bar",
    featured: false,
    visualType: "videobar",
    accent: "#14B8A6",
    shortDescription: "4K ultra-wide smart conferencing bar with AI auto-framing, voice tracking, and acoustic echo cancellation.",
    description: "Transforms any huddle room or hybrid classroom into a broadcast-grade collaboration studio with a 120° FOV lens and intelligent background noise suppression.",
    highlights: ["4K 120° Ultra-Wide", "AI Voice Tracking", "Plug & Play USB"],
    specs: {
      "Camera Sensor": "4K UHD ePTZ with 5× Digital Zoom",
      "Field of View": "120° Diagonal Ultra-Wide Lens",
      "AI Features": "Auto-Framing, Active Speaker Tracking, Noise Block",
      "Microphone Pickup": "6-Element Beamforming Array (Up to 8m Range)",
      "Compatibility": "Zoom, Microsoft Teams, Google Meet, Webex"
    }
  },
  {
    id: "cnx-brightclass-sensor",
    brand: "Cybernetyx",
    category: "Smart Classroom Kits",
    name: "Cybernetyx EyeRIS IX Interactive Sensor",
    featured: false,
    visualType: "sensor",
    accent: "#10B981",
    shortDescription: "Portable optical touch device that converts any standard projector surface or whiteboard into an interactive smart board.",
    description: "Cost-effective smart classroom upgrade for schools and colleges. Delivers high-speed 3D optical tracking with multi-touch stylus support on existing projection surfaces up to 120 inches.",
    highlights: ["Up to 120\" Surface", "Multi-Touch Stylus", "Portable Setup"],
    specs: {
      "Active Interactive Area": "Up to 120\" diagonal projection surface",
      "Tracking Technology": "High-Speed 3D Optical Sensing (200 fps)",
      "Calibration": "Auto-calibration in under 5 seconds",
      "Bundled Software": "IntelliSpace Interactive Whiteboard & STEM Library",
      "Interface": "USB Powered, Windows / Linux / Android Compatible"
    }
  },

  // ================= LG (4) =================
  {
    id: "lg-uh5n-signage",
    brand: "LG",
    category: "Digital Signage",
    name: "LG UH5N-E Series 4K UHD Digital Signage",
    featured: true,
    visualType: "signage",
    accent: "#0D9488",
    shortDescription: "24/7 commercial-grade 500-nit UHD signage with webOS 6.0, conformal coating, and ultra-slim 29.7mm profile.",
    description: "Designed for retail flagship stores, corporate lobbies, hospitals, and campuses. Features anti-glare IPS panels, high-security webOS signage platform, and IP5X dust resistance.",
    highlights: ["500 Nits 24/7 Rated", "webOS 6.0 Built-In", "IP5X Dust Resistant"],
    specs: {
      "Resolution & Panel": "3840 × 2160 (4K UHD) Commercial IPS Panel",
      "Available Sizes": "43\" / 50\" / 55\" / 65\" / 75\" / 86\"",
      "Brightness": "500 nits with 28% Anti-Glare Haze Coating",
      "Operation Rating": "24 Hours / 7 Days Continuous Commercial Use",
      "Platform": "LG webOS 6.0 Smart Signage Platform + SuperSign CMS",
      "Protection": "Conformal Coating (Humidity/Dust) & IP5X Certified"
    }
  },
  {
    id: "lg-createboard-tr3dk",
    brand: "LG",
    category: "Interactive Flat Panels",
    name: "LG CreateBoard TR3DK-BM Interactive Display",
    featured: true,
    visualType: "panel",
    accent: "#187A62",
    shortDescription: "Google EDLA-certified 4K interactive board with 40-point multi-touch, LG CreateBoard Lab, and wireless sharing.",
    description: "Purpose-built for modern classrooms and agile meeting rooms. Offers native Google Play Store access, QR-code instant cloud sign-in, and up to 9-screen wireless sharing via CreateBoard Share.",
    highlights: ["Google EDLA Certified", "40-Point Multi-Touch", "9-Screen Wireless Share"],
    specs: {
      "Display Sizes": "55\" / 65\" / 75\" / 86\" 4K UHD IPS",
      "Touch Points": "Up to 40 Simultaneous Touch Points (1mm Precision)",
      "OS & Certification": "Android 13 with Official Google EDLA Certification",
      "Screen Sharing": "LG CreateBoard Share (Up to 9 devices simultaneously)",
      "Connectivity": "USB-C (65W Charging), HDMI In/Out, OPS Slot, Dual LAN",
      "Management": "LG ConnectedCare DMS Remote Device Management"
    }
  },
  {
    id: "lg-vl5pj-videowall",
    brand: "LG",
    category: "Video Walls",
    name: "LG 55VL5PJ Ultra-Narrow Bezel Video Wall",
    featured: false,
    visualType: "ledwall",
    accent: "#0F766E",
    shortDescription: "Seamless 3.5mm bezel-to-bezel 55-inch IPS video wall engineered for control rooms, auditoriums, and lobbies.",
    description: "Delivers uniform color accuracy across tiled multi-screen arrays with LG's smart calibration algorithm and wide-angle IPS technology that prevents color distortion from any viewpoint.",
    highlights: ["3.5mm Bezel-to-Bezel", "500 Nits IPS", "Daisy-Chain Support"],
    specs: {
      "Screen Size": "55\" Commercial IPS Video Wall Display",
      "Bezel Width": "3.5 mm (Bezel-to-Bezel) Ultra-Narrow Seam",
      "Brightness": "500 nits | 24/7 Continuous Operation",
      "Tiling & Control": "LAN Daisy Chain + DisplayPort/HDMI Multi-Screen Sync",
      "Viewing Angle": "178° × 178° Color-Consistent IPS Panel"
    }
  },
  {
    id: "lg-laec015-aio-led",
    brand: "LG",
    category: "All-in-One LED",
    name: "LG LAEC015 136\" All-in-One Direct View LED",
    featured: false,
    visualType: "ledwall",
    accent: "#14B8A6",
    shortDescription: "136-inch Full HD All-in-One LED display with embedded controller, built-in speakers, and rapid 2-hour installation.",
    description: "Replaces complex projector setups in large conference halls and auditoriums with vibrant 500-nit direct-view LED brilliance, zero bezels, and plug-and-play single-cable power.",
    highlights: ["136\" Seamless LED", "1.56mm Pixel Pitch", "Embedded Controller"],
    specs: {
      "Screen Size & Resolution": "136\" Diagonal | Full HD (1920 × 1080)",
      "Pixel Pitch": "1.56 mm Fine-Pitch Direct View LED",
      "Brightness": "500 nits Peak Commercial Brightness",
      "Audio & Control": "Built-in Surface Sound Speakers + Embedded webOS Controller",
      "Maintenance": "Full Front-Access Magnetic LED Modules"
    }
  },

  // ================= MAXHUB (4) =================
  {
    id: "maxhub-v6-classic",
    brand: "MAXHUB",
    category: "Interactive Flat Panels",
    name: "MAXHUB V6 Classic Series Interactive Flat Panel",
    featured: true,
    visualType: "panel",
    accent: "#22A384",
    shortDescription: "Enterprise 4K collaboration board with 48MP AI camera, 8-array microphones, and ultra-accurate zero-parallax writing.",
    description: "Designed for high-impact corporate boardrooms and hybrid classrooms. Features high color-gamut 4K zero-bonding display, antibacterial glass, and instant BYOM wireless conferencing.",
    highlights: ["48MP 4K AI Camera", "90% NTSC Color", "USB-C 65W BYOM"],
    specs: {
      "Display Sizes": "65\" / 75\" / 86\" 4K UHD Zero-Bonded Anti-Glare",
      "Color Accuracy": "90% NTSC Wide Color Gamut (ΔE ≤ 2)",
      "Camera": "Integrated 48MP 4K Camera with Auto-Framing & Speaker Tracking",
      "Audio System": "2.1 Channel (2×10W + 20W Subwoofer) + 8-Mic Array (8m)",
      "Touch Technology": "40-Point Infrared Touch with ±1mm Writing Accuracy",
      "Connectivity": "Full-Function Type-C (Video, Audio, Touch, 65W PD)"
    }
  },
  {
    id: "maxhub-raptor-led",
    brand: "MAXHUB",
    category: "All-in-One LED",
    name: "MAXHUB Raptor Series Integrated LED Wall",
    featured: false,
    visualType: "ledwall",
    accent: "#10B981",
    shortDescription: "120\" to 220\" All-in-One Direct-View LED display with studio-grade audio and ultra-thin 31mm frameless cabinet.",
    description: "Engineered for executive auditoriums, lecture halls, and command centers. Integrates display, Android OS, wireless screen sharing, and 2×30W studio speakers in one sleek chassis.",
    highlights: ["120\"–220\" Seamless", "Studio 2×30W Audio", "31mm Ultra-Slim"],
    specs: {
      "Available Sizes": "120\" / 138\" / 150\" / 165\" / 180\" / 220\"",
      "Contrast Ratio": "6500:1 Deep Black Contrast",
      "Brightness": "550 nits Adjustable Ambient Brightness",
      "Audio": "Built-in 2 × 30W Professional Studio Speakers",
      "Wireless Sharing": "4-Way Split Screen via MAXHUB Share"
    }
  },
  {
    id: "maxhub-uc-s15",
    brand: "MAXHUB",
    category: "Video Conferencing",
    name: "MAXHUB UC S15 All-in-One Video Bar",
    featured: false,
    visualType: "videobar",
    accent: "#0D9488",
    shortDescription: "Intelligent 4K conferencing bar featuring 120° FOV, 6-mic beamforming array, and wireless BYOM screen sharing.",
    description: "A single-cable conferencing powerhouse for small-to-medium meeting rooms. Combines crisp 4K optics, intelligent speaker tracking, and built-in wireless presentation capabilities.",
    highlights: ["4K 120° AI Optics", "6-Mic 8m Pickup", "Wireless BYOM"],
    specs: {
      "Camera": "12MP 4K UHD Sony Sensor, 5× Digital Zoom, 120° FOV",
      "AI Framing": "Auto-Framing, Speaker Tracking, Intelligent Focus",
      "Audio": "6-Element Beamforming Mics (8m) + 10W Studio Speaker",
      "Connectivity": "USB-C, HDMI Out, Wi-Fi Dual-Band, Bluetooth",
      "Platform Ready": "Certified for Zoom, Teams, Google Meet & Cisco Webex"
    }
  },
  {
    id: "maxhub-cmd-signage",
    brand: "MAXHUB",
    category: "Digital Signage",
    name: "MAXHUB CMD Series 4K Commercial Display",
    featured: false,
    visualType: "signage",
    accent: "#187A62",
    shortDescription: "Non-touch 4K commercial presentation display with 25% anti-glare haze, Pivot MDM management, and wireless casting.",
    description: "Ideal for conference rooms, institutional notice boards, and corporate reception zones requiring crisp 4K clarity in both landscape and portrait orientations.",
    highlights: ["4K Anti-Glare 25%", "Portrait & Landscape", "MAXHUB Pivot MDM"],
    specs: {
      "Available Sizes": "43\" / 55\" / 65\" / 75\" / 86\" / 98\"",
      "Resolution & Haze": "4K UHD | 25% Anti-Glare Haze Coating",
      "Orientation": "Supports Landscape & Portrait Mounting (16/7 Rated)",
      "Screen Sharing": "Built-in MAXHUB Share (AirPlay, Miracast, Chromecast)",
      "Device Management": "Centralized Cloud Control via MAXHUB Pivot"
    }
  }
];
