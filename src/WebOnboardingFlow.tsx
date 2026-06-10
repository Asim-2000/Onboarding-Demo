import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Step =
  | "welcome"
  | "info"
  | "verify"
  | "insurance"
  | "eligibility"
  | "service"
  | "availability"
  | "profile"
  | "safety"
  | "crisis"
  | "confirm"
  | "card"
  | "booked"
  | "intake1"
  | "intake2"
  | "complete";

type CareFor = "me" | "else";
type Mode = "online" | "inperson";
type Timezone = "ET" | "CT" | "MT" | "PT";
type OtpMethod = "phone" | "email";

interface FlowState {
  seekingFor: CareFor;
  firstName: string;
  lastName: string;
  preferred: string;
  dob: string;
  state: string;
  email: string;
  phone: string;
  hear: string;
  sms: boolean;
  guardianName: string;
  relationship: string;
  payer: string;
  memberId: string;
  insuredState: string;
  policyholder: string;
  phFirst: string;
  phLast: string;
  phDob: string;
  selfPay: boolean;
  service: string;
  provider: string;
  slot: string;
  slotDate: string;
  mode: Mode;
  site: string;
}

interface ServiceOption {
  id: string;
  name: string;
  desc: string;
  short: string;
  price: string;
  cover: string;
}

interface ProfileCardBlock {
  type:
    | "heading"
    | "text"
    | "video"
    | "rows"
    | "quotes"
    | "sessions"
    | "scale"
    | "pills"
    | "bullets"
    | "cta";
  eyebrow?: string;
  title?: string;
  text?: string;
  small?: boolean;
  label?: string;
  note?: string;
  left?: string;
  right?: string;
  pos?: number;
  items?: Array<Record<string, string>>;
}

interface ProfileCard {
  tab: string;
  cover: string;
  blocks: ProfileCardBlock[];
}

interface Provider {
  id: string;
  first: string;
  name: string;
  cred: string;
  type: string;
  initials: string;
  sand?: boolean;
  statesShort: string;
  languages: string[];
  services: string[];
  blurb: string;
  nextAvail: string;
  slots: string[];
  cards: ProfileCard[];
}

interface DateOption {
  key: string;
  dow: string;
  dnum: number;
  full: string;
  isToday: boolean;
}

const DEFAULT_STATE: FlowState = {
  seekingFor: "me",
  firstName: "",
  lastName: "",
  preferred: "",
  dob: "",
  state: "",
  email: "",
  phone: "",
  hear: "",
  sms: false,
  guardianName: "",
  relationship: "",
  payer: "",
  memberId: "",
  insuredState: "",
  policyholder: "",
  phFirst: "",
  phLast: "",
  phDob: "",
  selfPay: false,
  service: "",
  provider: "",
  slot: "",
  slotDate: "",
  mode: "online",
  site: "",
};

const PRACTICE = {
  brand: "Allia Health",
  name: "Allia Psychiatry",
  oneLiner: "Thoughtful psychiatric and therapy care, on your schedule.",
  phone: "(212) 555-0148",
  email: "hello@alliahealth.com",
  notice:
    "We are currently welcoming new patients in New York. Most first visits are booked within a week.",
};

const ALLIA_APP_LINKS = {
  apple: "https://apps.apple.com/us/search?term=Allia%20Health",
  android: "https://play.google.com/store/search?q=Allia%20Health&c=apps",
};

const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

const HEAR_OPTIONS = [
  "A friend or family member",
  "My primary care doctor",
  "Google search",
  "Psychology Today",
  "Instagram or social media",
  "Insurance directory",
  "Other",
];

const RELATIONSHIPS = ["Parent", "Guardian", "Spouse", "Other"];

const PAYERS = [
  "Aetna",
  "Anthem",
  "Blue Shield",
  "Cigna",
  "Oxford",
  "Optum",
  "UnitedHealthcare",
  "Oscar Health",
  "Humana",
  "Magellan Health",
];

const SERVICES: ServiceOption[] = [
  {
    id: "intake",
    name: "Intake consultation",
    desc: "A 60-minute consultation with a licensed medical professional. Best when you are not sure where to start.",
    short: "Not sure where to start",
    price: "$20",
    cover: "linear-gradient(145deg,#b8a58a,#8f7a60)",
  },
  {
    id: "psychiatry",
    name: "Psychiatry consultation",
    desc: "Meet with a psychiatrist or psychiatric nurse practitioner for evaluation and a personalized plan.",
    short: "Medication and evaluation",
    price: "$20",
    cover: "linear-gradient(145deg,#5f6f7a,#3f4e58)",
  },
  {
    id: "therapy",
    name: "Therapy consultation",
    desc: "Meet with a licensed therapist for a 60-minute consultation to build a care plan together.",
    short: "Talk therapy",
    price: "$20",
    cover: "linear-gradient(145deg,#6f8b74,#4c6852)",
  },
];

const PROVIDERS: Provider[] = [
  {
    id: "volini",
    first: "Lucas",
    name: "Dr. Lucas Volini",
    cred: "LMFT - Therapist",
    type: "Talk therapy - ages 18+",
    initials: "LV",
    statesShort: "Licensed in NY",
    languages: ["English"],
    services: ["Therapy consultation", "Intake consultation"],
    blurb: "Family systems and trauma-informed care. Grounded, practical, and human.",
    nextAvail: "Thursday - 3:00 PM",
    slots: ["9:00 AM", "11:30 AM", "3:00 PM", "4:30 PM"],
    cards: [
      {
        tab: "Intro",
        cover: "linear-gradient(145deg,#c4b090,#907758)",
        blocks: [
          {
            type: "heading",
            eyebrow: "Therapy - LMFT",
            title: "Dr. Lucas Volini",
          },
          {
            type: "video",
            label: "What it feels like to work with me",
            note: "90-second intro video",
          },
          {
            type: "rows",
            items: [
              { k: "Next available", v: "Thursday - 3:00 PM" },
              { k: "Sees patients in", v: "New York" },
              { k: "Speaks", v: "English" },
            ],
          },
        ],
      },
      {
        tab: "About",
        cover: "linear-gradient(145deg,#6f8c87,#466560)",
        blocks: [
          {
            type: "heading",
            eyebrow: "About",
            title: "I think in systems and speak in stories.",
          },
          {
            type: "text",
            text: "Healing is less about fixing what is wrong and more about activating what is already there.",
          },
          {
            type: "sessions",
            title: "Your first three sessions",
            items: [
              { t: "Session 1", d: "Deep dive into your story and goals." },
              { t: "Session 2", d: "Identify patterns that keep showing up." },
              { t: "Session 3", d: "Define an action plan and momentum check." },
            ],
          },
        ],
      },
      {
        tab: "Approach",
        cover: "linear-gradient(145deg,#4d5f6f,#334250)",
        blocks: [
          {
            type: "heading",
            eyebrow: "My approach",
            title: "Balanced support with focused challenge.",
          },
          { type: "scale", left: "Warm support", right: "Focused challenge", pos: 50 },
          {
            type: "bullets",
            items: [
              { text: "Family systems lens" },
              { text: "Trauma-informed structure" },
              { text: "Clear action between sessions" },
            ],
          },
          { type: "cta", text: "Book a session with Lucas - slots open this week." },
        ],
      },
    ],
  },
  {
    id: "okafor",
    first: "Priya",
    name: "Dr. Priya Nair",
    cred: "MD - Psychiatrist",
    type: "Adult psychiatry - ages 18+",
    initials: "PN",
    statesShort: "Licensed in NY",
    languages: ["English", "Hindi"],
    services: ["Psychiatry consultation", "Intake consultation"],
    blurb: "Collaborative medication care with a whole-person approach.",
    nextAvail: "Tomorrow - 10:30 AM",
    slots: ["9:00 AM", "10:30 AM", "1:00 PM", "3:30 PM"],
    cards: [
      {
        tab: "Intro",
        cover: "linear-gradient(145deg,#7c6e8c,#4f4360)",
        blocks: [
          {
            type: "heading",
            eyebrow: "Psychiatry - MD",
            title: "Dr. Priya Nair",
          },
          {
            type: "rows",
            items: [
              { k: "Next available", v: "Tomorrow - 10:30 AM" },
              { k: "Sees patients in", v: "New York" },
              { k: "Speaks", v: "English, Hindi" },
            ],
          },
          {
            type: "pills",
            label: "Insurance accepted",
            items: [{ text: "Aetna" }, { text: "Cigna" }, { text: "Anthem" }],
          },
        ],
      },
      {
        tab: "About",
        cover: "linear-gradient(145deg,#7e8766,#576040)",
        blocks: [
          {
            type: "heading",
            eyebrow: "About",
            title: "Good care starts with feeling genuinely heard.",
          },
          {
            type: "text",
            text: "I take time to understand the full picture before discussing medication and treatment options.",
          },
        ],
      },
    ],
  },
  {
    id: "reyes",
    first: "Jordan",
    name: "Jordan Reyes",
    cred: "PMHNP-BC",
    type: "Anxiety, ADHD and burnout",
    initials: "JR",
    sand: true,
    statesShort: "Licensed in NY",
    languages: ["English", "Spanish"],
    services: ["Psychiatry consultation"],
    blurb: "Warm, practical, and jargon-free care.",
    nextAvail: "Friday - 2:00 PM",
    slots: ["11:00 AM", "2:00 PM", "4:30 PM"],
    cards: [
      {
        tab: "Intro",
        cover: "linear-gradient(145deg,#6f7c8a,#4d5865)",
        blocks: [
          {
            type: "heading",
            eyebrow: "Psychiatry - PMHNP-BC",
            title: "Jordan Reyes",
          },
          {
            type: "rows",
            items: [
              { k: "Next available", v: "Friday - 2:00 PM" },
              { k: "Sees patients in", v: "New York" },
              { k: "Speaks", v: "English, Spanish" },
            ],
          },
        ],
      },
      {
        tab: "About",
        cover: "linear-gradient(145deg,#84736a,#5b4b44)",
        blocks: [
          {
            type: "heading",
            eyebrow: "About",
            title: "Warm, practical, and paced to you.",
          },
          {
            type: "text",
            text: "I work with many people navigating anxiety, ADHD, and burnout, and keep care practical.",
          },
        ],
      },
    ],
  },
];

const PHQ_QUESTIONS = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble sleeping too much or too little",
  "Feeling tired or having little energy",
];

const GAD_QUESTIONS = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
];

const SCALE_OPTIONS = [
  "Not at all",
  "Several days",
  "Over half the days",
  "Nearly every day",
];

const STEP_TEXT: Partial<Record<Step, string>> = {
  info: "Step 1 of 9 - Your information",
  verify: "Step 2 of 9 - Verify phone",
  insurance: "Step 3 of 9 - Insurance",
  eligibility: "Step 4 of 9 - Coverage",
  service: "Step 5 of 9 - Scheduling",
  availability: "Step 5 of 9 - Scheduling",
  profile: "Step 5 of 9 - Scheduling",
  safety: "Step 6 of 9 - Safety check",
  crisis: "Step 6 of 9 - Safety resources",
  confirm: "Step 7 of 9 - Confirm visit",
  card: "Step 8 of 9 - Card on file",
  booked: "Step 9 of 9 - Appointment booked",
};

const ICONS: Record<string, string> = {
  arrowRight: "M4 12h15M13 6l6 6-6 6",
  chevronLeft: "M15 5l-7 7 7 7",
  chevronRight: "M9 5l7 7-7 7",
  chevronDown: "M5 9l7 7 7-7",
  check: "M5 13l4 4L19 7",
  close: "M6 6l12 12M18 6L6 18",
  plusCircle: "M12 8.5v7M8.5 12h7M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z",
  mail: "M3 6.5h18v11H3zM3.5 7l8.5 6 8.5-6",
  calendar: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4",
  calendarPlus: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4M12 12v6M9 15h6",
  creditCard: "M3 6h18v12H3zM3 10h18M7 15h3",
  search: "M11 11m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M20 20l-3.6-3.6",
  user: "M12 8a4 4 0 1 0 0-8M4.5 20c0-4.1 3.6-6.5 7.5-6.5s7.5 2.4 7.5 6.5",
  lock: "M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5zM12 14v3",
  shieldCheck:
    "M12 3l7 3v5.5c0 4.2-3 7.4-7 8.8-4-1.4-7-4.6-7-8.8V6zM9 12l2 2 4-4",
  info: "M12 11v5M12 7.6h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  building: "M5 3h14v18H5zM9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3",
  video: "M3 6h13v12H3zM16 10l5-3v10l-5-3z",
  pin: "M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11zM12 10a2.5 2.5 0 1 0 0-5",
  brain:
    "M8.5 7.2A3 3 0 0 1 12 5.4a3 3 0 0 1 3.5 1.8 3 3 0 0 1 1.3 4.9A3 3 0 0 1 15 17H9a3 3 0 0 1-1.8-5.1 3 3 0 0 1 1.3-4.7z",
  phone:
    "M5 4h3.5l1.8 4.5-2.3 1.6a11.5 11.5 0 0 0 5.1 5.1l1.6-2.3L20 16v3.5a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 6.6 1.5 1.5 0 0 1 5 4z",
  ambulance:
    "M1.5 7h13v9h-13zM14.5 10.5H18l3 3V16h-6.5zM6 18a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4M17.5 18a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4M6 10.5h3M7.5 9v3",
  heart: "M12 20c-4.6-3-7.5-6-7.5-9.8A3.7 3.7 0 0 1 12 7.2a3.7 3.7 0 0 1 7.5 3C19.5 14 16.6 17 12 20z",
  clock: "M12 21a9 9 0 1 0 0-18M12 7v5.3l3.2 2",
  refresh: "M4 11.5a8 8 0 0 1 13.4-4.9L20 9M20 4.5V9h-4.5M20 12.5a8 8 0 0 1-13.4 4.9L4 15M4 19.5V15h4.5",
  alert: "M12 4.5l8.5 14.5H3.5zM12 10v4.5M12 17.6h.01",
  wifi: "M2.5 9.2a14 14 0 0 1 19 0M6 12.6a9 9 0 0 1 12 0M9.3 16a4.5 4.5 0 0 1 5.4 0M12 19h.01",
};

function Icon({
  name,
  size = 18,
  color = "currentColor",
  stroke = 1.8,
  style,
}: {
  name: keyof typeof ICONS;
  size?: number;
  color?: string;
  stroke?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "0 0 auto", ...style }}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function Mark({ size = 26, color = "#20595F" }: { size?: number; color?: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" }}>
      <span
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "linear-gradient(180deg,#0B3E43,#00909A)",
          display: "inline-block",
        }}
      />
      <span
        className="serif"
        style={{
          fontSize: size * 0.76,
          fontWeight: 600,
          color,
          letterSpacing: "-0.02em",
        }}
      >
        {PRACTICE.brand}
      </span>
    </span>
  );
}

function Field({
  label,
  hint,
  children,
  style,
}: {
  label: ReactNode;
  hint?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <label style={{ display: "block", ...style }}>
      <span className="ob-label">{label}</span>
      {children}
      {hint && (
        <span style={{ display: "block", marginTop: 7, fontSize: 12.5, color: "#9B8059" }}>
          {hint}
        </span>
      )}
    </label>
  );
}

function TextInput({
  value,
  placeholder,
  mono,
  icon,
  type = "text",
  onChange,
}: {
  value: string;
  placeholder?: string;
  mono?: boolean;
  icon?: keyof typeof ICONS;
  type?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <div style={{ position: "relative" }}>
      {icon && (
        <span
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#B9AE99",
          }}
        >
          <Icon name={icon} size={16} />
        </span>
      )}
      <input
        className={`ob-input${mono ? " mono" : ""}`}
        value={value}
        type={type}
        placeholder={placeholder}
        style={icon ? { paddingLeft: 40 } : undefined}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </div>
  );
}

function SelectField({
  value,
  options,
  placeholder,
  onChange,
}: {
  value: string;
  options: string[];
  placeholder?: string;
  onChange?: (value: string) => void;
}) {
  const isPlaceholder = !value;
  return (
    <select
      className={`ob-select${isPlaceholder ? " placeholder" : ""}`}
      value={value}
      onChange={(event) => onChange?.(event.target.value)}
    >
      <option value="">{placeholder || "Select"}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function Segmented({
  value,
  options,
  onChange,
}: {
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))`,
        gap: 8,
      }}
    >
      {options.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            style={{
              padding: "12px 12px",
              borderRadius: 10,
              border: `1.5px solid ${active ? "#2E959E" : "#DCD3C4"}`,
              background: active ? "#F2FBFB" : "#fff",
              color: active ? "#1F5F66" : "#5A6B6A",
              fontSize: 14.5,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function OptionList({
  value,
  options,
  onChange,
}: {
  value: string;
  options: Array<string | { value: string; title: string; desc?: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {options.map((option) => {
        const normalized =
          typeof option === "string"
            ? { value: option, title: option, desc: "" }
            : {
                value: option.value,
                title: option.title,
                desc: option.desc || "",
              };
        const active = value === normalized.value;
        return (
          <button
            key={normalized.value}
            type="button"
            onClick={() => onChange(normalized.value)}
            style={{
              width: "100%",
              textAlign: "left",
              borderRadius: 10,
              border: `1.5px solid ${active ? "#2E959E" : "#E7E0D4"}`,
              background: active ? "#F2FBFB" : "#fff",
              padding: "12px 13px",
              display: "flex",
              gap: 10,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                marginTop: 2,
                border: `1.5px solid ${active ? "#2E959E" : "#CFC4B0"}`,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {active && (
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "#2E959E",
                  }}
                />
              )}
            </span>
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", fontSize: 14.5, fontWeight: 600, color: "#18363A" }}>
                {normalized.title}
              </span>
              {normalized.desc && (
                <span style={{ display: "block", marginTop: 3, fontSize: 13.5, color: "#6B7B7A" }}>
                  {normalized.desc}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function CheckboxRow({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      style={{
        width: "100%",
        border: "none",
        background: "transparent",
        padding: 0,
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      <span className={`ob-check${checked ? " on" : ""}`}>{checked ? <Icon name="check" size={14} color="#fff" /> : null}</span>
      <span style={{ marginTop: 1, fontSize: 13.5, lineHeight: 1.5, color: "#5A6B6A" }}>
        {children}
      </span>
    </button>
  );
}

function InfoInline({ text }: { text: string }) {
  return (
    <span
      title={text}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 16,
        height: 16,
        marginLeft: 6,
        borderRadius: "50%",
        background: "#EFE7D7",
        color: "#9B8059",
      }}
    >
      <Icon name="info" size={11} />
    </span>
  );
}

function Shell({
  stepText,
  cardWidth = 620,
  onBack,
  footer = true,
  accent,
  children,
}: {
  stepText?: string;
  cardWidth?: number;
  onBack?: () => void;
  footer?: boolean;
  accent?: string;
  children: ReactNode;
}) {
  return (
    <div className="ob" style={{ background: "#F1EFE9" }}>
      <div
        style={{
          height: 62,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
          borderBottom: "1px solid #E7E0D4",
          background: "rgba(245,243,238,.7)",
        }}
      >
        <Mark />
        {stepText ? (
          <span className="ob-step">
            {stepText}
          </span>
        ) : (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              fontSize: 13.5,
              color: "#9B8059",
              fontWeight: 500,
            }}
          >
            <Icon name="lock" size={15} color="#9B8059" /> Private and secure
          </span>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          top: 62,
          left: 0,
          right: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "30px 20px",
        }}
      >
        <div
          style={{
            width: cardWidth,
            background: accent || "#fff",
            borderRadius: 18,
            border: accent ? "none" : "1px solid #ECE5D8",
            boxShadow: accent
              ? "0 30px 70px -24px rgba(11,62,67,.45)"
              : "0 24px 50px -28px rgba(42,54,71,.20), 0 2px 6px rgba(42,54,71,.04)",
            padding: "34px 36px",
            maxHeight: "calc(100vh - 138px)",
            overflow: "auto",
          }}
        >
          {onBack && (
            <button
              type="button"
              className="ob-btn ob-btn-ghost"
              style={{ marginBottom: 18, padding: "8px 12px", fontSize: 13.5 }}
              onClick={onBack}
            >
              <Icon name="chevronLeft" size={15} /> Back
            </button>
          )}
          {children}
        </div>
        {footer && (
          <div
            style={{
              marginTop: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 12.5,
              color: "#9B8059",
            }}
          >
            <Icon name="shieldCheck" size={14} color="#AC8E63" /> Secured by Allia Health
            - HIPAA-compliant
          </div>
        )}
      </div>
    </div>
  );
}

function primaryButton(label: string, onClick: () => void, disabled = false) {
  return (
    <button
      className="ob-btn ob-btn-primary ob-btn-block"
      style={{ marginTop: 24, padding: "15px 24px", fontSize: 15.5 }}
      onClick={onClick}
      disabled={disabled}
    >
      {label} <Icon name="arrowRight" size={17} color="#fff" />
    </button>
  );
}

function buildDates(startOffset = 0): DateOption[] {
  const output: DateOption[] = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);

  for (let index = 0; index < 10; index += 1) {
    const date = new Date(base);
    date.setDate(base.getDate() + startOffset + index);
    output.push({
      key: date.toISOString().slice(0, 10),
      dow: date.toLocaleDateString("en-US", { weekday: "short" }),
      dnum: date.getDate(),
      full: date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      }),
      isToday: startOffset === 0 && index === 0,
    });
  }

  return output;
}

function DateStrip({
  offset,
  selected,
  setOffset,
  setSelected,
}: {
  offset: number;
  selected: string;
  setOffset: (value: number) => void;
  setSelected: (value: string) => void;
}) {
  const dates = buildDates(offset);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <button
        type="button"
        className="ob-btn ob-btn-ghost"
        style={{ padding: "8px 10px", minWidth: 36 }}
        disabled={offset === 0}
        onClick={() => setOffset(Math.max(0, offset - 5))}
      >
        <Icon name="chevronLeft" size={14} />
      </button>
      <div style={{ display: "flex", gap: 8, flex: 1 }}>
        {dates.map((date) => {
          const active = date.key === selected;
          return (
            <button
              key={date.key}
              type="button"
              onClick={() => setSelected(date.key)}
              style={{
                flex: 1,
                borderRadius: 10,
                border: `1.5px solid ${active ? "#2E959E" : "#E7E0D4"}`,
                background: active ? "#F2FBFB" : "#fff",
                padding: "10px 8px",
                cursor: "pointer",
              }}
            >
              <span style={{ display: "block", fontSize: 12, color: "#9B8059" }}>
                {date.isToday ? "Today" : date.dow}
              </span>
              <span
                className="mono"
                style={{ display: "block", marginTop: 3, fontSize: 15, fontWeight: 600, color: "#18363A" }}
              >
                {date.dnum}
              </span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="ob-btn ob-btn-ghost"
        style={{ padding: "8px 10px", minWidth: 36 }}
        onClick={() => setOffset(offset + 5)}
      >
        <Icon name="chevronRight" size={14} />
      </button>
    </div>
  );
}

function CardBlockRenderer({ block }: { block: ProfileCardBlock }) {
  if (block.type === "heading") {
    return (
      <div>
        {block.eyebrow && (
          <div style={{ fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "#9B8059", fontWeight: 700 }}>
            {block.eyebrow}
          </div>
        )}
        <h3 className="serif" style={{ margin: "8px 0 0", fontSize: 23, lineHeight: 1.2, fontWeight: 600 }}>
          {block.title}
        </h3>
      </div>
    );
  }

  if (block.type === "text") {
    return (
      <p style={{ margin: 0, fontSize: block.small ? 13.5 : 14.5, lineHeight: 1.6, color: "#4F605F" }}>
        {block.text}
      </p>
    );
  }

  if (block.type === "video") {
    return (
      <button
        type="button"
        className="ob-btn ob-btn-ghost"
        style={{ width: "100%", justifyContent: "flex-start", padding: "10px 12px", fontSize: 13.5 }}
      >
        <Icon name="video" size={16} /> {block.label}
        <span style={{ color: "#9B8059", fontWeight: 500 }}>- {block.note}</span>
      </button>
    );
  }

  if (block.type === "rows") {
    const rows = block.items || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {rows.map((item, index) => (
          <div key={`${item.k || item.label || "row"}-${index}`} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontSize: 13, color: "#8B958F" }}>{item.k}</span>
            <span style={{ fontSize: 13.5, color: "#18363A", fontWeight: 600, textAlign: "right" }}>{item.v}</span>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "quotes") {
    const quotes = block.items || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {quotes.map((quote, index) => (
          <div
            key={`${quote.who || "quote"}-${index}`}
            style={{
              border: "1px solid #E7E0D4",
              borderRadius: 10,
              padding: "11px 12px",
              background: "#F9F7F2",
            }}
          >
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: "#4F605F" }}>{quote.text}</p>
            <p style={{ margin: "8px 0 0", fontSize: 12.5, color: "#9B8059", fontWeight: 600 }}>- {quote.who}</p>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "sessions") {
    const sessions = block.items || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {block.title && <div style={{ fontSize: 13, color: "#9B8059", fontWeight: 700 }}>{block.title}</div>}
        {sessions.map((session, index) => (
          <div key={`${session.t || "session"}-${index}`} style={{ display: "flex", gap: 10 }}>
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: "#E5F8F8",
                color: "#1F5F66",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 12,
                fontWeight: 700,
                marginTop: 2,
                flex: "0 0 auto",
              }}
            >
              {index + 1}
            </span>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "#18363A" }}>{session.t}</div>
              <div style={{ fontSize: 13.5, color: "#4F605F" }}>{session.d}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (block.type === "scale") {
    const position = block.pos ?? 50;
    return (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "#9B8059" }}>
          <span>{block.left}</span>
          <span>{block.right}</span>
        </div>
        <div style={{ marginTop: 7, height: 6, borderRadius: 999, background: "#ECE5D8", position: "relative" }}>
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: `${position}%`,
              transform: "translate(-50%,-50%)",
              width: 13,
              height: 13,
              borderRadius: "50%",
              background: "#2E959E",
              border: "2px solid #fff",
            }}
          />
        </div>
      </div>
    );
  }

  if (block.type === "pills") {
    const pills = block.items || [];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {block.label && <div style={{ fontSize: 13, color: "#9B8059", fontWeight: 700 }}>{block.label}</div>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {pills.map((pill, index) => (
            <span
              key={`${pill.text || "pill"}-${index}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 999,
                background: "#EFE7D7",
                color: "#725D40",
                fontSize: 12.5,
                fontWeight: 600,
                padding: "6px 11px",
              }}
            >
              {pill.text}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (block.type === "bullets") {
    const bullets = block.items || [];
    return (
      <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
        {bullets.map((bullet, index) => (
          <li key={`${bullet.text || "bullet"}-${index}`} style={{ display: "flex", gap: 8, fontSize: 13.5, color: "#4F605F", lineHeight: 1.5 }}>
            <span style={{ marginTop: 1 }}>
              <Icon name="check" size={14} color="#119143" />
            </span>
            <span>{bullet.text}</span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "cta") {
    return (
      <div
        style={{
          border: "1px solid #D8ECEE",
          background: "#F2FBFB",
          color: "#1F5F66",
          borderRadius: 10,
          padding: "10px 12px",
          fontSize: 13.5,
          fontWeight: 600,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <Icon name="calendarPlus" size={16} color="#2E959E" />
        {block.text}
      </div>
    );
  }

  return null;
}

function CardDeck({ cards }: { cards: ProfileCard[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [cards]);

  if (!cards.length) {
    return null;
  }

  const current = cards[index];

  function move(delta: number) {
    setIndex((previous) => {
      const next = previous + delta;
      if (next < 0) {
        return 0;
      }
      if (next >= cards.length) {
        return cards.length - 1;
      }
      return next;
    });
  }

  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {cards.map((card, cardIndex) => {
          const active = cardIndex === index;
          return (
            <button
              key={card.tab}
              type="button"
              onClick={() => setIndex(cardIndex)}
              style={{
                borderRadius: 999,
                border: `1px solid ${active ? "#2E959E" : "#DCD3C4"}`,
                background: active ? "#F2FBFB" : "#fff",
                color: active ? "#1F5F66" : "#6B7B7A",
                padding: "6px 11px",
                fontSize: 12.5,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {card.tab}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
        <button
          type="button"
          className="ob-btn ob-btn-ghost"
          style={{ padding: "8px 10px", minWidth: 36 }}
          disabled={index === 0}
          onClick={() => move(-1)}
        >
          <Icon name="chevronLeft" size={14} />
        </button>
        <div
          style={{
            flex: 1,
            border: "1px solid #E7E0D4",
            borderRadius: 12,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <div style={{ height: 156, background: current.cover }} />
          <div style={{ padding: "14px 14px", display: "flex", flexDirection: "column", gap: 12 }}>
            {current.blocks.map((block, blockIndex) => (
              <CardBlockRenderer key={`${block.type}-${blockIndex}`} block={block} />
            ))}
          </div>
        </div>
        <button
          type="button"
          className="ob-btn ob-btn-ghost"
          style={{ padding: "8px 10px", minWidth: 36 }}
          disabled={index === cards.length - 1}
          onClick={() => move(1)}
        >
          <Icon name="chevronRight" size={14} />
        </button>
      </div>
      <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 6 }}>
        {cards.map((card, dotIndex) => (
          <span
            key={`${card.tab}-dot`}
            onClick={() => setIndex(dotIndex)}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: dotIndex === index ? "#2E959E" : "#D8CEC0",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function RepeatGroup({
  icon,
  title,
  addLabel,
  fields,
  items,
  onChange,
}: {
  icon: keyof typeof ICONS;
  title: string;
  addLabel: string;
  fields: Array<{ key: string; label: string; placeholder: string }>;
  items: Array<Record<string, string>>;
  onChange: (items: Array<Record<string, string>>) => void;
}) {
  function updateItem(index: number, key: string, value: string) {
    const next = items.map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item));
    onChange(next);
  }

  function addItem() {
    onChange([...items, {}]);
  }

  function removeItem(index: number) {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <div
      style={{
        border: "1px solid #E7E0D4",
        borderRadius: 12,
        padding: "14px 14px",
        background: "#fff",
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14, color: "#18363A", fontWeight: 700 }}>
        <Icon name={icon} size={16} color="#2E959E" /> {title}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
        {items.map((item, index) => (
          <div
            key={`${title}-${index}`}
            style={{
              border: "1px solid #EEE8DD",
              borderRadius: 10,
              background: "#FAF8F4",
              padding: "10px 10px",
              position: "relative",
            }}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => removeItem(index)}
                style={{
                  border: "none",
                  background: "transparent",
                  position: "absolute",
                  right: 8,
                  top: 7,
                  cursor: "pointer",
                  color: "#9B8059",
                }}
              >
                <Icon name="close" size={14} />
              </button>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 9 }}>
              {fields.map((field) => (
                <div key={field.key}>
                  <div style={{ fontSize: 11.5, textTransform: "uppercase", letterSpacing: ".09em", color: "#9B8059", fontWeight: 700, marginBottom: 5 }}>
                    {field.label}
                  </div>
                  <input
                    className="ob-input"
                    placeholder={field.placeholder}
                    value={item[field.key] || ""}
                    onChange={(event) => updateItem(index, field.key, event.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addItem}
        style={{
          border: "none",
          background: "transparent",
          marginTop: 10,
          padding: 0,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          color: "#2E959E",
          fontWeight: 600,
          cursor: "pointer",
          fontSize: 13.5,
        }}
      >
        <Icon name="plusCircle" size={14} color="#2E959E" />
        {addLabel}
      </button>
    </div>
  );
}

function Screener({
  name,
  sub,
  questions,
  threshold,
  answers,
  onChange,
}: {
  name: string;
  sub: string;
  questions: string[];
  threshold: number;
  answers: Record<number, number>;
  onChange: (answers: Record<number, number>) => void;
}) {
  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === questions.length;
  const score = Object.values(answers).reduce((sum, current) => sum + current, 0);
  const flagged = complete && score >= threshold;

  return (
    <div style={{ border: "1px solid #E7E0D4", borderRadius: 12, padding: "14px 14px", background: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#18363A" }}>{name}</div>
          <div style={{ marginTop: 3, fontSize: 13, color: "#7A8988" }}>{sub}</div>
        </div>
        {!complete ? (
          <span
            style={{
              alignSelf: "flex-start",
              borderRadius: 999,
              background: "#EFE7D7",
              color: "#725D40",
              fontSize: 12,
              fontWeight: 700,
              padding: "5px 9px",
            }}
          >
            {answeredCount}/{questions.length}
          </span>
        ) : (
          <span
            style={{
              alignSelf: "flex-start",
              borderRadius: 999,
              background: flagged ? "#FFF7D6" : "#E3FAE1",
              color: flagged ? "#8A6B00" : "#017737",
              fontSize: 12,
              fontWeight: 700,
              padding: "5px 9px",
            }}
          >
            Score {score}
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        {questions.map((question, questionIndex) => (
          <div key={`${name}-${questionIndex}`}>
            <div style={{ fontSize: 13.5, color: "#3F5255", lineHeight: 1.45 }}>
              {questionIndex + 1}. {question}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: 7, marginTop: 8 }}>
              {SCALE_OPTIONS.map((label, scaleIndex) => {
                const active = answers[questionIndex] === scaleIndex;
                return (
                  <button
                    key={`${label}-${scaleIndex}`}
                    type="button"
                    onClick={() => onChange({ ...answers, [questionIndex]: scaleIndex })}
                    style={{
                      borderRadius: 9,
                      border: `1px solid ${active ? "#2E959E" : "#DCD3C4"}`,
                      background: active ? "#F2FBFB" : "#fff",
                      padding: "7px 6px",
                      fontSize: 12,
                      color: active ? "#1F5F66" : "#647573",
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WebOnboardingFlow() {
  const initialDateKey = useMemo(() => buildDates(0)[0]?.key ?? "", []);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const [screen, setScreen] = useState<Step>("welcome");
  const [, setHistory] = useState<Step[]>([]);
  const [state, setState] = useState<FlowState>(DEFAULT_STATE);
  const [verifying, setVerifying] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [otpSeconds, setOtpSeconds] = useState(52);
  const [otpMethod, setOtpMethod] = useState<OtpMethod>("phone");
  const [availabilityMode, setAvailabilityMode] = useState<Mode>("online");
  const [availabilityOffset, setAvailabilityOffset] = useState(0);
  const [availabilityDate, setAvailabilityDate] = useState(initialDateKey);
  const [profileOffset, setProfileOffset] = useState(0);
  const [profileDate, setProfileDate] = useState(initialDateKey);
  const [safetyQ1, setSafetyQ1] = useState("");
  const [safetyQ2, setSafetyQ2] = useState("");
  const [safetyQ3, setSafetyQ3] = useState("");
  const [safetyExclusion, setSafetyExclusion] = useState("");
  const [timezone, setTimezone] = useState<Timezone>("PT");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [medications, setMedications] = useState<Array<Record<string, string>>>([{}]);
  const [previousMeds, setPreviousMeds] = useState<Array<Record<string, string>>>([{}]);
  const [allergies, setAllergies] = useState<Array<Record<string, string>>>([{}]);
  const [diagnoses, setDiagnoses] = useState<Array<Record<string, string>>>([{}]);
  const [phqAnswers, setPhqAnswers] = useState<Record<number, number>>({});
  const [gadAnswers, setGadAnswers] = useState<Record<number, number>>({});

  const availabilityDates = useMemo(() => buildDates(availabilityOffset), [availabilityOffset]);
  const profileDates = useMemo(() => buildDates(profileOffset), [profileOffset]);
  const availabilityDateObj = availabilityDates.find((date) => date.key === availabilityDate) || availabilityDates[0];
  const profileDateObj = profileDates.find((date) => date.key === profileDate) || profileDates[0];

  const selectedProvider = PROVIDERS.find((provider) => provider.id === state.provider) || PROVIDERS[0];

  const otpReady = otpDigits.every((digit) => Boolean(digit));
  const maskedPhone = useMemo(() => {
    const raw = (state.phone || "5550000000").replace(/\D/g, "").slice(-10).padStart(10, "0");
    return `(${raw.slice(0, 3)}) ${raw.slice(3, 6)}-${raw.slice(6)}`.replace(/\d(?=\d{4})/g, "•");
  }, [state.phone]);
  const maskedEmail = useMemo(() => {
    const value = (state.email || "").trim();
    if (!value.includes("@")) {
      return "••••@example.com";
    }
    const [localPart, domainPart] = value.split("@");
    if (!localPart || !domainPart) {
      return "••••@example.com";
    }
    const visibleLocal =
      localPart.length <= 2
        ? `${localPart.slice(0, 1)}•`
        : `${localPart.slice(0, 1)}${"•".repeat(localPart.length - 2)}${localPart.slice(-1)}`;
    return `${visibleLocal}@${domainPart}`;
  }, [state.email]);

  const excludedBySafety = safetyExclusion === "Yes";
  const safetyReady =
    safetyQ1 === "No" &&
    Boolean(safetyQ2) &&
    (safetyQ2 === "No" || Boolean(safetyQ3)) &&
    Boolean(safetyExclusion) &&
    !excludedBySafety;

  const cardReady =
    cardNumber.replace(/\s/g, "").length >= 15 &&
    cardExpiry.length === 5 &&
    cardCvv.length >= 3;

  const otpDestination = otpMethod === "email" ? maskedEmail : maskedPhone;
  const otpTargetReady = otpMethod === "email" ? Boolean(state.email.trim()) : Boolean(state.phone.trim());

  useEffect(() => {
    if (screen !== "verify" || otpSeconds <= 0) {
      return;
    }
    const timer = window.setTimeout(() => {
      setOtpSeconds((previous) => Math.max(0, previous - 1));
    }, 1000);
    return () => {
      window.clearTimeout(timer);
    };
  }, [screen, otpSeconds]);

  function setField<K extends keyof FlowState>(key: K, value: FlowState[K]) {
    setState((previous) => ({ ...previous, [key]: value }));
  }

  function go(next: Step) {
    setHistory((previous) => [...previous, screen]);
    setScreen(next);
  }

  function back() {
    setHistory((previous) => {
      if (!previous.length) {
        return previous;
      }
      const copy = [...previous];
      const prior = copy.pop();
      if (prior) {
        setScreen(prior);
      }
      return copy;
    });
  }

  function resetJourney() {
    setScreen("welcome");
    setHistory([]);
    setState({ ...DEFAULT_STATE });
    setVerifying(false);
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpSeconds(52);
    setOtpMethod("phone");
    setAvailabilityMode("online");
    setAvailabilityOffset(0);
    setAvailabilityDate(initialDateKey);
    setProfileOffset(0);
    setProfileDate(initialDateKey);
    setSafetyQ1("");
    setSafetyQ2("");
    setSafetyQ3("");
    setSafetyExclusion("");
    setTimezone("PT");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setMedications([{}]);
    setPreviousMeds([{}]);
    setAllergies([{}]);
    setDiagnoses([{}]);
    setPhqAnswers({});
    setGadAnswers({});
  }

  function verifyInsurance() {
    if (verifying) {
      return;
    }
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      go("eligibility");
    }, 1600);
  }

  function setOtpDigit(index: number, raw: string) {
    const value = raw.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = value;
    setOtpDigits(next);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
    if (next.every((digit) => Boolean(digit))) {
      window.setTimeout(() => {
        go("insurance");
      }, 280);
    }
  }

  function onOtpKey(index: number, key: string) {
    if (key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }

  function chooseOtpMethod(value: OtpMethod) {
    setOtpMethod(value);
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpSeconds(52);
  }

  function providerSlots(provider: Provider, providerIndex: number, dateIndex: number) {
    if (!provider.slots.length) {
      return [];
    }
    if ((dateIndex + providerIndex) % 3 === 2) {
      return [];
    }
    return provider.slots;
  }

  function chooseAvailabilitySlot(provider: Provider, slot: string) {
    const dateLabel = availabilityDateObj?.full || buildDates(0)[0]?.full || "";
    setState((previous) => ({
      ...previous,
      provider: provider.id,
      slot,
      slotDate: dateLabel,
      mode: availabilityMode,
      site:
        availabilityMode === "inperson"
          ? previous.site || "Allia Health - Manhattan"
          : "",
    }));
    go("safety");
  }

  function chooseProfileSlot(slot: string) {
    const dateLabel = profileDateObj?.full || buildDates(0)[0]?.full || "";
    setState((previous) => ({
      ...previous,
      provider: selectedProvider.id,
      slot,
      slotDate: dateLabel,
      mode: previous.mode || availabilityMode,
      site:
        previous.mode === "inperson" || availabilityMode === "inperson"
          ? previous.site || "Allia Health - Manhattan"
          : "",
    }));
    go("safety");
  }

  function answerSafetyQ1(value: string) {
    setSafetyQ1(value);
    if (value === "Yes") {
      go("crisis");
    }
  }

  function answerSafetyQ2(value: string) {
    setSafetyQ2(value);
    if (value === "Yes, currently") {
      go("crisis");
    }
    if (value === "No") {
      setSafetyQ3("");
    }
  }

  function answerSafetyQ3(value: string) {
    setSafetyQ3(value);
    if (value === "Almost always") {
      go("crisis");
    }
  }

  function formatCardNumber(value: string) {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  function formatCardExpiry(value: string) {
    const normalized = value.replace(/\D/g, "").slice(0, 4);
    if (normalized.length <= 2) {
      return normalized;
    }
    return `${normalized.slice(0, 2)}/${normalized.slice(2)}`;
  }

  if (screen === "welcome") {
    return (
      <Shell cardWidth={700}>
        <div>
          <div
            style={{
              fontSize: 11.5,
              textTransform: "uppercase",
              letterSpacing: ".14em",
              fontWeight: 700,
              color: "#2E959E",
            }}
          >
            New patient intake
          </div>
          <h1 className="serif" style={{ margin: "12px 0 0", fontSize: 38, lineHeight: 1.08, fontWeight: 600 }}>
            Welcome to your intake flow
          </h1>
          <p style={{ margin: "14px 0 0", fontSize: 16, lineHeight: 1.55, color: "#5A6B6A", maxWidth: 560 }}>
            This short experience helps you share your details, review availability, and book your first visit in a few steps.
          </p>

          <p style={{ margin: "22px 0 0", fontSize: 12, textTransform: "uppercase", letterSpacing: ".1em", color: "#9B8059", fontWeight: 700 }}>
            What to expect
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
            {[
              ["1", "A few quick questions", "We gather key details to get you started."],
              ["2", "Review availability", "You can look through options and choose a time that works."],
              ["3", "Confirm your booking", "You finish intake and we get your first visit on the calendar."],
            ].map((row) => (
              <div key={row[0]} style={{ display: "flex", gap: 10 }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: "#E5F8F8",
                    color: "#1F5F66",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    marginTop: 2,
                  }}
                >
                  {row[0]}
                </span>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: "#18363A" }}>{row[1]}</div>
                  <div style={{ marginTop: 2, fontSize: 13.5, color: "#6C7B7A" }}>{row[2]}</div>
                </div>
              </div>
            ))}
          </div>
          {primaryButton("Get started", () => go("info"))}
        </div>
      </Shell>
    );
  }

  if (screen === "info") {
    const forMe = state.seekingFor === "me";
    return (
      <Shell stepText={STEP_TEXT.info} cardWidth={710} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Tell us a little about you
        </h1>
        <div style={{ marginTop: 22 }}>
          <Field label="Who are you seeking care for?">
            <Segmented
              value={state.seekingFor}
              onChange={(value) => setField("seekingFor", value as CareFor)}
              options={[
                { value: "me", label: "For me" },
                { value: "else", label: "Someone else" },
              ]}
            />
          </Field>
        </div>

        <p
          style={{
            margin: "20px 0 10px",
            fontSize: 12,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "#9B8059",
            fontWeight: 700,
          }}
        >
          {forMe ? "Your information" : "Patient information"}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px 16px" }}>
          <Field label="Legal first name">
            <TextInput value={state.firstName} placeholder="e.g. Jane" onChange={(value) => setField("firstName", value)} />
          </Field>
          <Field label="Legal last name">
            <TextInput value={state.lastName} placeholder="e.g. Doe" onChange={(value) => setField("lastName", value)} />
          </Field>
          <Field
            label="Preferred name"
            hint={forMe ? "We use your first name if left blank." : "We use their first name if left blank."}
          >
            <TextInput value={state.preferred} placeholder="What should we call you?" onChange={(value) => setField("preferred", value)} />
          </Field>
          <Field label={forMe ? "Date of birth" : "Patient date of birth"}>
            <TextInput value={state.dob} placeholder="MM/DD/YY" icon="calendar" onChange={(value) => setField("dob", value)} />
          </Field>
          <Field label="State">
            <SelectField value={state.state} options={US_STATES} onChange={(value) => setField("state", value)} />
          </Field>
          <Field label="How did you hear about us?">
            <SelectField value={state.hear} options={HEAR_OPTIONS} onChange={(value) => setField("hear", value)} />
          </Field>
        </div>

        {!forMe && (
          <>
            <p
              style={{
                margin: "20px 0 10px",
                fontSize: 12,
                letterSpacing: ".1em",
                textTransform: "uppercase",
                color: "#9B8059",
                fontWeight: 700,
              }}
            >
              Your contact information
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px 16px" }}>
              <Field label="Your name">
                <TextInput value={state.guardianName} icon="user" onChange={(value) => setField("guardianName", value)} />
              </Field>
              <Field label="Relationship to patient">
                <SelectField value={state.relationship} options={RELATIONSHIPS} onChange={(value) => setField("relationship", value)} />
              </Field>
            </div>
          </>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px 16px", marginTop: 15 }}>
          <Field label="Email address">
            <TextInput value={state.email} icon="mail" type="email" onChange={(value) => setField("email", value)} />
          </Field>
          <Field label="Mobile phone number">
            <TextInput value={state.phone} icon="phone" placeholder="(555) 000-0000" onChange={(value) => setField("phone", value)} />
          </Field>
        </div>

        <div style={{ marginTop: 16 }}>
          <CheckboxRow checked={state.sms} onChange={(value) => setField("sms", value)}>
            I agree to receive informational SMS from {PRACTICE.name} regarding account and appointment notifications.
          </CheckboxRow>
        </div>

        <p style={{ margin: "14px 0 0", fontSize: 12.5, lineHeight: 1.55, color: "#7A8988" }}>
          By continuing, you agree to our Privacy Policy, HIPAA Notice, Telehealth Consent, and Terms of Service.
        </p>
        {primaryButton("Continue", () => go("verify"))}
      </Shell>
    );
  }

  if (screen === "verify") {
    return (
      <Shell stepText={STEP_TEXT.verify} cardWidth={560} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Let&apos;s confirm your contact
        </h1>
        <div style={{ marginTop: 16 }}>
          <Field label="Send the one-time code by">
            <Segmented
              value={otpMethod}
              onChange={(value) => chooseOtpMethod(value as OtpMethod)}
              options={[
                { value: "phone", label: "Text message" },
                { value: "email", label: "Email" },
              ]}
            />
          </Field>
        </div>
        <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.55, color: "#5A6B6A" }}>
          Enter the 6-digit code we sent to <strong style={{ color: "#18363A" }}>{otpDestination}</strong>.
        </p>
        {!otpTargetReady && (
          <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.55, color: "#9B8059" }}>
            Please go back and add your {otpMethod === "email" ? "email address" : "phone number"} first.
          </p>
        )}

        <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
          <div className="ob-otp">
            {otpDigits.map((digit, index) => (
              <input
                key={`otp-${index}`}
                ref={(element) => {
                  otpRefs.current[index] = element;
                }}
                value={digit}
                inputMode="numeric"
                maxLength={1}
                className={`cell${digit ? " filled" : ""}`}
                style={{
                  width: 52,
                  height: 60,
                  borderRadius: 10,
                  border: "1px solid #DCD3C4",
                  textAlign: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 24,
                  color: "#18363A",
                  outline: "none",
                }}
                onChange={(event) => setOtpDigit(index, event.target.value)}
                onKeyDown={(event) => onOtpKey(index, event.key)}
                autoFocus={index === 0}
              />
            ))}
          </div>
        </div>

        <p style={{ margin: "16px 0 0", textAlign: "center", fontSize: 13.5, color: "#9B8059" }}>
          Didn&apos;t get a code?{" "}
          {otpSeconds > 0 ? (
            <>
              Resend in <span className="mono" style={{ color: "#18363A" }}>0:{String(otpSeconds).padStart(2, "0")}</span>
            </>
          ) : (
            <span className="ob-link" onClick={() => setOtpSeconds(52)}>
              Resend via {otpMethod === "email" ? "email" : "text"}
            </span>
          )}
        </p>

        {primaryButton("Verify", () => go("insurance"), !otpReady || !otpTargetReady)}
      </Shell>
    );
  }

  if (screen === "insurance") {
    const policyNotMe = state.policyholder && state.policyholder !== "Me";

    return (
      <Shell stepText={STEP_TEXT.insurance} cardWidth={640} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Let&apos;s verify your insurance
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.55, color: "#5A6B6A" }}>
          We run a real-time eligibility check so you know your costs up front.
        </p>

        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px 16px" }}>
          <Field label="Insurance company">
            <SelectField value={state.payer} options={PAYERS} onChange={(value) => setField("payer", value)} />
          </Field>
          <Field
            label={
              <>
                Member ID
                <InfoInline text="You can find this on your insurance card or policy documents." />
              </>
            }
          >
            <TextInput value={state.memberId} icon="creditCard" onChange={(value) => setField("memberId", value)} />
          </Field>
          <Field label="State insured in">
            <SelectField value={state.insuredState} options={US_STATES} onChange={(value) => setField("insuredState", value)} />
          </Field>
          <Field
            label={
              <>
                Primary policyholder
                <InfoInline text="Primary policyholder should match your insurance policy records." />
              </>
            }
          >
            <OptionList
              value={state.policyholder}
              onChange={(value) => setField("policyholder", value)}
              options={["Me", "Spouse", "Parent", "Grandparent", "Foster parent", "Other"]}
            />
          </Field>
        </div>

        {policyNotMe && (
          <div
            style={{
              marginTop: 14,
              border: "1px solid #E7E0D4",
              borderRadius: 12,
              background: "#FAF8F4",
              padding: "12px 12px",
            }}
          >
            <p style={{ margin: 0, fontSize: 13.5, color: "#5A6B6A", lineHeight: 1.5 }}>
              Provide policyholder details to avoid insurance processing issues.
            </p>
            <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              <TextInput value={state.phFirst} placeholder="First name" onChange={(value) => setField("phFirst", value)} />
              <TextInput value={state.phLast} placeholder="Last name" onChange={(value) => setField("phLast", value)} />
              <TextInput value={state.phDob} placeholder="MM/DD/YY" icon="calendar" onChange={(value) => setField("phDob", value)} />
            </div>
          </div>
        )}

        <button
          className="ob-btn ob-btn-primary ob-btn-block"
          style={{ marginTop: 24, padding: "15px 24px", fontSize: 15.5 }}
          onClick={verifyInsurance}
          disabled={verifying}
        >
          {verifying ? "Checking eligibility..." : "Verify insurance"}
          {!verifying && <Icon name="shieldCheck" size={16} color="#fff" />}
        </button>
      </Shell>
    );
  }

  if (screen === "eligibility") {
    return (
      <Shell stepText={STEP_TEXT.eligibility} cardWidth={620} onBack={back} accent="#18363A">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            borderRadius: 999,
            background: "#E3FAE1",
            color: "#017737",
            fontSize: 12.5,
            fontWeight: 700,
            padding: "6px 11px",
          }}
        >
          <Icon name="check" size={14} color="#017737" />
          You are covered
        </div>

        <h1 className="serif" style={{ margin: "16px 0 0", fontSize: 44, lineHeight: 1, color: "#fff", fontWeight: 600 }}>
          $20
          <span style={{ fontSize: 16, marginLeft: 10, color: "rgba(255,255,255,.8)", fontWeight: 500 }}>
            estimated per visit
          </span>
        </h1>
        <p style={{ margin: "14px 0 0", fontSize: 15, lineHeight: 1.55, color: "rgba(255,255,255,.8)" }}>
          We verified your benefits with <strong style={{ color: "#fff" }}>{state.payer || "your insurer"}</strong>.
          This estimate reflects current plan coverage.
        </p>

        <div style={{ height: 1, background: "rgba(255,255,255,.14)", margin: "22px 0 18px" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            ["Insured state", state.insuredState || state.state || "New York"],
            ["Member ID", state.memberId || "XJH-4471902"],
            ["Plan type", "PPO - In network"],
            ["Session type", "60-minute consultation"],
          ].map((row) => (
            <div
              key={row[0]}
              style={{
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,.15)",
                background: "rgba(255,255,255,.06)",
                padding: "10px 12px",
              }}
            >
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".08em" }}>
                {row[0]}
              </div>
              <div style={{ marginTop: 4, fontSize: 14, color: "#fff", fontWeight: 600 }}>{row[1]}</div>
            </div>
          ))}
        </div>

        <button
          className="ob-btn ob-btn-block"
          style={{
            marginTop: 24,
            padding: "15px 24px",
            fontSize: 15.5,
            background: "#fff",
            color: "#18363A",
          }}
          onClick={() => go("availability")}
        >
          Continue <Icon name="arrowRight" size={16} color="#18363A" />
        </button>
      </Shell>
    );
  }

  if (screen === "service") {
    return (
      <Shell stepText={STEP_TEXT.service} cardWidth={760} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          What are you looking for?
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.55, color: "#5A6B6A" }}>
          Each option is a 60-minute consultation. Estimated cost is <strong style={{ color: "#1F5F66" }}>$20 per visit</strong>.
        </p>
        <div
          style={{
            marginTop: 14,
            border: "1px solid #D8ECEE",
            borderRadius: 10,
            background: "#F2FBFB",
            color: "#1F5F66",
            padding: "10px 12px",
            fontSize: 13.5,
          }}
        >
          {PRACTICE.notice}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 12, marginTop: 14 }}>
          {SERVICES.map((service) => {
            const active = state.service === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setField("service", service.id)}
                style={{
                  borderRadius: 12,
                  border: `1.5px solid ${active ? "#2E959E" : "#E7E0D4"}`,
                  background: "#fff",
                  boxShadow: active ? "0 0 0 4px rgba(46,149,158,.10)" : "none",
                  cursor: "pointer",
                  textAlign: "left",
                  padding: 0,
                  overflow: "hidden",
                }}
              >
                <div style={{ height: 120, background: service.cover, position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: 10,
                      top: 10,
                      borderRadius: 999,
                      background: "rgba(255,255,255,.18)",
                      color: "#fff",
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: "5px 8px",
                    }}
                  >
                    {service.short}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      right: 10,
                      top: 10,
                      borderRadius: 999,
                      background: "#fff",
                      color: "#18363A",
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "4px 8px",
                    }}
                  >
                    {service.price} / visit
                  </span>
                </div>
                <div style={{ padding: "12px 12px" }}>
                  <div className="serif" style={{ fontSize: 18, fontWeight: 600, color: "#18363A" }}>
                    {service.name}
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: 13.5, lineHeight: 1.55, color: "#5A6B6A" }}>
                    {service.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        {primaryButton("Get started", () => go("availability"), !state.service)}
      </Shell>
    );
  }

  if (screen === "availability") {
    const availabilityDateIndex = availabilityDates.findIndex((date) => date.key === availabilityDate);
    const selectedProviderId = state.provider || PROVIDERS[0]?.id;

    return (
      <Shell stepText={STEP_TEXT.availability} cardWidth={860} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Choose a clinician and time
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A6B6A" }}>
          Select a clinician to view their open appointment times.
        </p>

        <div style={{ marginTop: 15, display: "grid", gridTemplateColumns: "220px 1fr", gap: 12 }}>
          <Segmented
            value={availabilityMode}
            onChange={(value) => setAvailabilityMode(value as Mode)}
            options={[
              { value: "inperson", label: "In-person" },
              { value: "online", label: "Online" },
            ]}
          />
          <DateStrip
            offset={availabilityOffset}
            selected={availabilityDate}
            setOffset={setAvailabilityOffset}
            setSelected={setAvailabilityDate}
          />
        </div>

        <p style={{ margin: "10px 0 0", fontSize: 13, color: "#7A8988" }}>
          Times shown in Eastern Time (ET) - {availabilityDateObj?.full}
        </p>

        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
          {PROVIDERS.map((provider, providerIndex) => {
            const isSelected = selectedProviderId === provider.id;
            const slots = isSelected ? providerSlots(provider, providerIndex, availabilityDateIndex) : [];
            return (
              <div
                key={provider.id}
                style={{
                  border: `1px solid ${isSelected ? "#2E959E" : "#E7E0D4"}`,
                  boxShadow: isSelected ? "0 0 0 4px rgba(46,149,158,.08)" : "none",
                  borderRadius: 12,
                  padding: "12px 12px",
                  background: "#fff",
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setField("provider", provider.id);
                    setField("mode", availabilityMode);
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    width: "100%",
                    padding: 0,
                    textAlign: "left",
                    display: "flex",
                    gap: 10,
                    cursor: "pointer",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "50%",
                      background: provider.sand ? "#DCCBB5" : "#2E959E",
                      color: provider.sand ? "#725D40" : "#fff",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13.5,
                      fontWeight: 700,
                      flex: "0 0 auto",
                    }}
                  >
                    {provider.initials}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: "#18363A" }}>{provider.name}</div>
                    <div style={{ marginTop: 2, fontSize: 13, color: "#7A8988" }}>{provider.cred}</div>
                    <div style={{ marginTop: 4, fontSize: 13.5, color: "#5A6B6A" }}>{provider.blurb}</div>
                  </div>
                  <span style={{ color: "#2E959E", fontSize: 13.5, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
                    {isSelected ? "Viewing times" : "View times"} <Icon name="chevronRight" size={14} color="#2E959E" />
                  </span>
                </button>

                {isSelected &&
                  (slots.length ? (
                    <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {slots.map((slot) => (
                        <button
                          key={`${provider.id}-${slot}`}
                          type="button"
                          className="ob-btn ob-btn-ghost"
                          style={{ padding: "8px 10px", fontSize: 13.5 }}
                          onClick={() => chooseAvailabilitySlot(provider, slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: "10px 0 0", fontSize: 13.5, color: "#8B958F" }}>
                      No availability during this period.
                    </p>
                  ))}
              </div>
            );
          })}
        </div>
      </Shell>
    );
  }

  if (screen === "profile") {
    const profileDateIndex = profileDates.findIndex((date) => date.key === profileDate);
    const profileSlots = providerSlots(selectedProvider, PROVIDERS.findIndex((provider) => provider.id === selectedProvider.id), profileDateIndex);

    return (
      <Shell stepText={STEP_TEXT.profile} cardWidth={860} onBack={back}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              background: selectedProvider.sand ? "#DCCBB5" : "#2E959E",
              color: selectedProvider.sand ? "#725D40" : "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {selectedProvider.initials}
          </span>
          <div style={{ flex: 1 }}>
            <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
              {selectedProvider.name}
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: 14, color: "#5A6B6A" }}>
              {selectedProvider.cred} - {selectedProvider.type}
            </p>
          </div>
          <div
            style={{
              borderRadius: 10,
              border: "1px solid #E7E0D4",
              padding: "8px 10px",
              textAlign: "right",
            }}
          >
            <div style={{ fontSize: 11.5, color: "#9B8059", textTransform: "uppercase", letterSpacing: ".08em" }}>
              Next available
            </div>
            <div style={{ marginTop: 3, fontSize: 13.5, color: "#18363A", fontWeight: 700 }}>
              {selectedProvider.nextAvail}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {selectedProvider.services.map((service) => (
            <span
              key={`${selectedProvider.id}-${service}`}
              style={{
                borderRadius: 999,
                background: "#E5F8F8",
                color: "#1F5F66",
                fontSize: 12.5,
                fontWeight: 600,
                padding: "6px 10px",
              }}
            >
              {service}
            </span>
          ))}
          {selectedProvider.languages.map((language) => (
            <span
              key={`${selectedProvider.id}-${language}`}
              style={{
                borderRadius: 999,
                background: "#EFE7D7",
                color: "#725D40",
                fontSize: 12.5,
                fontWeight: 600,
                padding: "6px 10px",
              }}
            >
              {language}
            </span>
          ))}
        </div>

        <p
          style={{
            margin: "16px 0 0",
            fontSize: 12,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "#9B8059",
            fontWeight: 700,
          }}
        >
          Get to know {selectedProvider.first} - flick through
        </p>
        <CardDeck cards={selectedProvider.cards} />

        <div style={{ height: 1, background: "#E7E0D4", margin: "18px 0 0" }} />

        <div style={{ marginTop: 16 }}>
          <h3 className="serif" style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 600 }}>
            Book a time with {selectedProvider.first}
          </h3>
          <div style={{ marginTop: 10 }}>
            <DateStrip
              offset={profileOffset}
              selected={profileDate}
              setOffset={setProfileOffset}
              setSelected={setProfileDate}
            />
          </div>
          <p style={{ margin: "10px 0 0", fontSize: 13, color: "#7A8988" }}>
            Times in Eastern Time (ET) - {profileDateObj?.full}
          </p>

          {profileSlots.length ? (
            <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
              {profileSlots.map((slot) => (
                <button
                  key={`${selectedProvider.id}-${slot}`}
                  type="button"
                  className="ob-btn ob-btn-ghost"
                  style={{ padding: "8px 10px", fontSize: 13.5 }}
                  onClick={() => chooseProfileSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <p style={{ margin: "10px 0 0", fontSize: 13.5, color: "#8B958F" }}>
              No availability during this period.
            </p>
          )}
        </div>
      </Shell>
    );
  }

  if (screen === "safety") {
    return (
      <Shell stepText={STEP_TEXT.safety} cardWidth={700} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Before we confirm your appointment
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.55, color: "#5A6B6A" }}>
          A few questions to make sure you get the right kind of support. Please answer honestly.
        </p>

        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: 14.5, color: "#18363A", fontWeight: 600 }}>
              Are you currently looking for emergency mental health support?
            </p>
            <OptionList value={safetyQ1} options={["No", "Yes"]} onChange={answerSafetyQ1} />
          </div>
          <div>
            <p style={{ margin: "0 0 8px", fontSize: 14.5, color: "#18363A", fontWeight: 600 }}>
              Have you had specific thoughts about harming yourself?
            </p>
            <OptionList
              value={safetyQ2}
              options={["No", "Yes, currently", "Yes, in the past week", "Yes, more than a week ago"]}
              onChange={answerSafetyQ2}
            />
          </div>
          {safetyQ2 && safetyQ2 !== "No" && (
            <div>
              <p style={{ margin: "0 0 8px", fontSize: 14.5, color: "#18363A", fontWeight: 600 }}>
                How often do these thoughts come up?
              </p>
              <OptionList
                value={safetyQ3}
                options={["Rarely", "Sometimes", "Often", "Almost always"]}
                onChange={answerSafetyQ3}
              />
            </div>
          )}
          <div>
            <p style={{ margin: "0 0 8px", fontSize: 14.5, color: "#18363A", fontWeight: 600 }}>
              Have you been hospitalized for psychiatric reasons in the past 30 days?
            </p>
            <OptionList value={safetyExclusion} options={["No", "Yes"]} onChange={setSafetyExclusion} />
          </div>
        </div>

        {excludedBySafety && (
          <div
            style={{
              marginTop: 14,
              border: "1px solid #F5D7A7",
              borderRadius: 12,
              background: "#FFF8E8",
              color: "#795500",
              padding: "12px 12px",
            }}
          >
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>
              Based on your answers, this may not be the right setting for immediate care. Please contact us directly.
            </p>
            <p style={{ margin: "8px 0 0", fontSize: 13.5 }}>
              {PRACTICE.phone} - {PRACTICE.email}
            </p>
          </div>
        )}

        {primaryButton("Continue", () => go("confirm"), !safetyReady)}
      </Shell>
    );
  }

  if (screen === "crisis") {
    return (
      <Shell stepText={STEP_TEXT.crisis} cardWidth={620} onBack={back}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <span
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "#FFEFEF",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="heart" size={28} color="#C23B3B" />
          </span>
        </div>
        <h1 className="serif" style={{ margin: "14px 0 0", textAlign: "center", fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          It sounds like you need support right now
        </h1>
        <p style={{ margin: "10px auto 0", textAlign: "center", maxWidth: 440, fontSize: 15, lineHeight: 1.55, color: "#5A6B6A" }}>
          Please reach out to one of these services immediately. They are free, confidential, and available 24/7.
        </p>

        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            ["phone", "Call or text 988", "Suicide and Crisis Lifeline"],
            ["mail", "Text HOME to 741741", "Crisis Text Line"],
            ["ambulance", "Call 911", "If you are in immediate danger"],
          ].map((row) => (
            <div
              key={row[1]}
              style={{
                border: "1px solid #E7E0D4",
                borderRadius: 12,
                background: "#fff",
                padding: "11px 12px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: "#F2FBFB",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#2E959E",
                }}
              >
                <Icon name={row[0] as keyof typeof ICONS} size={16} color="#2E959E" />
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#18363A" }}>{row[1]}</div>
                <div style={{ marginTop: 2, fontSize: 13, color: "#7A8988" }}>{row[2]}</div>
              </div>
              <Icon name="arrowRight" size={14} color="#9B8059" />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, fontSize: 13.5, color: "#5A6B6A" }}>
          You can also reach us at {PRACTICE.phone} or {PRACTICE.email}.
        </div>
      </Shell>
    );
  }

  if (screen === "confirm") {
    const inPerson = state.mode === "inperson";

    return (
      <Shell stepText={STEP_TEXT.confirm} cardWidth={680} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Here is your appointment
        </h1>

        <div style={{ marginTop: 16, border: "1px solid #E7E0D4", borderRadius: 12, background: "#fff", padding: "12px 12px" }}>
          {[
            ["Clinician", `${selectedProvider.name} - ${selectedProvider.cred}`, "user"],
            ["Date", state.slotDate || availabilityDateObj?.full || "", "calendar"],
            ["Time", `${state.slot || "1:00 PM"} ${timezone}`, "clock"],
            [
              "Location",
              inPerson ? state.site || "Allia Health - Manhattan" : "Online telehealth session",
              inPerson ? "pin" : "video",
            ],
          ].map((row) => (
            <div key={row[0]} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", borderTop: row[0] === "Clinician" ? "none" : "1px solid #F0EADD" }}>
              <Icon name={row[2] as keyof typeof ICONS} size={16} color="#2E959E" />
              <span style={{ width: 92, fontSize: 12.5, color: "#9B8059", textTransform: "uppercase", letterSpacing: ".08em" }}>
                {row[0]}
              </span>
              <span style={{ fontSize: 14, color: "#18363A", fontWeight: 600 }}>{row[1]}</span>
            </div>
          ))}
        </div>

        <Field label="Show times in" style={{ marginTop: 14 }}>
          <Segmented
            value={timezone}
            onChange={(value) => setTimezone(value as Timezone)}
            options={[
              { value: "ET", label: "ET" },
              { value: "CT", label: "CT" },
              { value: "MT", label: "MT" },
              { value: "PT", label: "PT" },
            ]}
          />
        </Field>

        {primaryButton("Confirm my appointment", () => go("card"))}
      </Shell>
    );
  }

  if (screen === "card") {
    return (
      <Shell stepText={STEP_TEXT.card} cardWidth={640} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Almost done
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A6B6A" }}>
          We keep a card on file for visits. You are not charged until after the appointment.
        </p>

        <div
          style={{
            marginTop: 16,
            borderRadius: 14,
            background: "linear-gradient(145deg,#1f5f66,#163f44)",
            color: "#fff",
            padding: "16px 16px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ width: 30, height: 22, borderRadius: 4, background: "rgba(255,255,255,.3)", display: "inline-block" }} />
            <Icon name="wifi" size={16} color="rgba(255,255,255,.7)" />
          </div>
          <div className="mono" style={{ marginTop: 16, fontSize: 20, letterSpacing: ".08em" }}>
            {cardNumber || "•••• •••• •••• ••••"}
          </div>
          <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.7)", letterSpacing: ".08em" }}>CARDHOLDER</div>
              <div style={{ marginTop: 2, fontSize: 13, fontWeight: 600 }}>
                {(state.firstName || "JANE").toUpperCase()} {(state.lastName || "DOE").toUpperCase()}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10.5, color: "rgba(255,255,255,.7)", letterSpacing: ".08em" }}>EXPIRES</div>
              <div style={{ marginTop: 2, fontSize: 13, fontWeight: 600 }}>{cardExpiry || "••/••"}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 12px" }}>
          <Field label="Card number" style={{ gridColumn: "1 / -1" }}>
            <TextInput
              value={cardNumber}
              icon="creditCard"
              placeholder="1234 5678 9012 3456"
              onChange={(value) => setCardNumber(formatCardNumber(value))}
            />
          </Field>
          <Field label="Expiry">
            <TextInput
              value={cardExpiry}
              placeholder="MM/YY"
              onChange={(value) => setCardExpiry(formatCardExpiry(value))}
            />
          </Field>
          <Field label="CVV">
            <TextInput
              value={cardCvv}
              icon="lock"
              placeholder="123"
              onChange={(value) => setCardCvv(value.replace(/\D/g, "").slice(0, 4))}
            />
          </Field>
        </div>

        <p style={{ margin: "12px 0 0", fontSize: 12.5, lineHeight: 1.5, color: "#7A8988" }}>
          By confirming, you agree to our Privacy Policy, HIPAA Notice, Telehealth Consent, and Terms of Service.
        </p>
        {primaryButton("Confirm my appointment", () => go("booked"), !cardReady)}
      </Shell>
    );
  }

  if (screen === "booked") {
    const inPerson = state.mode === "inperson";
    return (
      <Shell stepText={STEP_TEXT.booked} cardWidth={640}>
        <div style={{ textAlign: "center" }}>
          <span
            style={{
              width: 66,
              height: 66,
              borderRadius: "50%",
              background: "#E3FAE1",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="check" size={34} color="#119143" />
          </span>
          <h1 className="serif" style={{ margin: "14px 0 0", fontSize: 32, lineHeight: 1.1, fontWeight: 600 }}>
            You are booked.
          </h1>
        </div>

        <div style={{ marginTop: 16, border: "1px solid #E7E0D4", borderRadius: 12, background: "#fff", padding: "12px 12px" }}>
          {[
            ["Clinician", `${selectedProvider.name} - ${selectedProvider.cred}`, "user"],
            ["When", `${state.slotDate || availabilityDateObj?.full || ""} - ${state.slot || "1:00 PM"} ${timezone}`, "calendar"],
            ["Location", inPerson ? state.site || "Allia Health - Manhattan" : "Online telehealth session", inPerson ? "pin" : "video"],
          ].map((row) => (
            <div key={row[0]} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", borderTop: row[0] === "Clinician" ? "none" : "1px solid #F0EADD" }}>
              <Icon name={row[2] as keyof typeof ICONS} size={16} color="#2E959E" />
              <span style={{ width: 76, fontSize: 12.5, color: "#9B8059", textTransform: "uppercase", letterSpacing: ".08em" }}>
                {row[0]}
              </span>
              <span style={{ fontSize: 14, color: "#18363A", fontWeight: 600 }}>{row[1]}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, border: "1px solid #E7E0D4", borderRadius: 12, background: "#FAF8F4", padding: "12px 12px" }}>
          <p style={{ margin: 0, fontSize: 14.5, color: "#18363A", fontWeight: 700 }}>
            What happens next
          </p>
          <p style={{ margin: "6px 0 0", fontSize: 13.5, color: "#5A6B6A", lineHeight: 1.5 }}>
            Download the Allia app to complete your details before your visit.
          </p>
          <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <a
              href={ALLIA_APP_LINKS.apple}
              target="_blank"
              rel="noreferrer"
              className="ob-btn ob-btn-ghost ob-btn-block"
              style={{ padding: "10px 12px", fontSize: 13.5, textDecoration: "none" }}
            >
              <Icon name="phone" size={15} /> Download on iOS
            </a>
            <a
              href={ALLIA_APP_LINKS.android}
              target="_blank"
              rel="noreferrer"
              className="ob-btn ob-btn-ghost ob-btn-block"
              style={{ padding: "10px 12px", fontSize: 13.5, textDecoration: "none" }}
            >
              <Icon name="phone" size={15} /> Download on Android
            </a>
          </div>
        </div>

        {primaryButton("Done", resetJourney)}
      </Shell>
    );
  }

  if (screen === "intake1") {
    return (
      <Shell stepText={STEP_TEXT.intake1} cardWidth={760} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          A few things before your appointment
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A6B6A" }}>
          This helps your clinician prepare. Add as many as you need, or skip what does not apply.
        </p>

        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          <RepeatGroup
            icon="brain"
            title="Current medications"
            addLabel="Add a medication"
            fields={[
              { key: "name", label: "Medication", placeholder: "e.g. Sertraline" },
              { key: "dose", label: "Dose", placeholder: "e.g. 50 mg" },
              { key: "freq", label: "Frequency", placeholder: "e.g. Once daily" },
            ]}
            items={medications}
            onChange={setMedications}
          />
          <RepeatGroup
            icon="clock"
            title="Previous medications"
            addLabel="Add a previous medication"
            fields={[
              { key: "name", label: "Medication", placeholder: "e.g. Fluoxetine" },
              { key: "dose", label: "Dose", placeholder: "e.g. 20 mg" },
              { key: "reason", label: "Reason for stopping", placeholder: "e.g. Side effects" },
            ]}
            items={previousMeds}
            onChange={setPreviousMeds}
          />
          <RepeatGroup
            icon="alert"
            title="Allergies"
            addLabel="Add an allergy"
            fields={[
              { key: "name", label: "Allergy", placeholder: "e.g. Penicillin" },
              { key: "reaction", label: "Reaction", placeholder: "e.g. Hives" },
            ]}
            items={allergies}
            onChange={setAllergies}
          />
          <RepeatGroup
            icon="shieldCheck"
            title="Current diagnoses"
            addLabel="Add a diagnosis"
            fields={[{ key: "name", label: "Diagnosis", placeholder: "e.g. Generalized anxiety disorder" }]}
            items={diagnoses}
            onChange={setDiagnoses}
          />
        </div>
        {primaryButton("Save and continue", () => go("intake2"))}
      </Shell>
    );
  }

  if (screen === "intake2") {
    return (
      <Shell stepText={STEP_TEXT.intake2} cardWidth={760} onBack={back}>
        <h1 className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.12, fontWeight: 600 }}>
          Just a few more things
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: 15, lineHeight: 1.55, color: "#5A6B6A" }}>
          Your clinician assigned these based on the care you are seeking. They are scored automatically.
        </p>

        <p
          style={{
            margin: "16px 0 8px",
            fontSize: 12,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "#9B8059",
            fontWeight: 700,
          }}
        >
          Over the last 2 weeks, how often have you been bothered by...
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Screener
            name="PHQ-9"
            sub="Depression screener - 9 questions (4 shown)"
            questions={PHQ_QUESTIONS}
            threshold={5}
            answers={phqAnswers}
            onChange={setPhqAnswers}
          />
          <Screener
            name="GAD-7"
            sub="Anxiety screener - 7 questions (3 shown)"
            questions={GAD_QUESTIONS}
            threshold={4}
            answers={gadAnswers}
            onChange={setGadAnswers}
          />
          <div
            style={{
              border: "1px solid #E7E0D4",
              borderRadius: 12,
              padding: "14px 14px",
              background: "#fff",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#18363A" }}>
                  Practice intake form
                </div>
                <div style={{ marginTop: 3, fontSize: 13, color: "#7A8988" }}>
                  Allia new-patient questionnaire
                </div>
              </div>
              <span
                style={{
                  borderRadius: 999,
                  background: "#E3FAE1",
                  color: "#017737",
                  fontSize: 12,
                  fontWeight: 700,
                  padding: "5px 9px",
                }}
              >
                Complete
              </span>
            </div>
            <p style={{ margin: "9px 0 0", fontSize: 13.5, color: "#5A6B6A", lineHeight: 1.5 }}>
              Consent to treat, practice policies, and goals for care are all set.
            </p>
          </div>
        </div>

        {primaryButton("Submit", () => go("complete"))}
      </Shell>
    );
  }

  return (
    <Shell stepText={STEP_TEXT.complete} cardWidth={620}>
      <div style={{ textAlign: "center" }}>
        <span
          style={{
            width: 66,
            height: 66,
            borderRadius: "50%",
            background: "#E3FAE1",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="check" size={34} color="#119143" />
        </span>
        <h1 className="serif" style={{ margin: "16px 0 0", fontSize: 32, lineHeight: 1.1, fontWeight: 600 }}>
          You are all set.
        </h1>
        <p style={{ margin: "10px auto 0", maxWidth: 420, fontSize: 15.5, lineHeight: 1.55, color: "#5A6B6A" }}>
          Your clinician will review your information before your appointment.
        </p>
      </div>

      <div style={{ marginTop: 18, border: "1px solid #E7E0D4", borderRadius: 12, background: "#fff", padding: "8px 14px" }}>
        {[
          ["Clinician", `${selectedProvider.name} - ${selectedProvider.cred}`],
          ["When", `${state.slotDate || availabilityDateObj?.full || ""} - ${state.slot || "1:00 PM"} ${timezone}`],
          [
            "Location",
            state.mode === "inperson" ? state.site || "Allia Health - Manhattan" : "Online telehealth session",
          ],
          ["Intake forms", "Submitted"],
        ].map((row, index) => (
          <div
            key={row[0]}
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              padding: "11px 0",
              borderTop: index === 0 ? "none" : "1px solid #F0EADD",
            }}
          >
            <Icon name="check" size={14} color="#119143" />
            <span style={{ width: 86, fontSize: 12.5, color: "#9B8059", textTransform: "uppercase", letterSpacing: ".08em" }}>
              {row[0]}
            </span>
            <span style={{ fontSize: 14, color: "#18363A", fontWeight: 600 }}>{row[1]}</span>
          </div>
        ))}
      </div>

      <button
        className="ob-btn ob-btn-primary ob-btn-block"
        style={{ marginTop: 20, padding: "15px 24px", fontSize: 15.5 }}
        onClick={resetJourney}
      >
        Start over <Icon name="refresh" size={16} color="#fff" />
      </button>
    </Shell>
  );
}
