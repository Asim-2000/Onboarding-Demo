;(function(){
/* ============================================================
   ob-kit.jsx — shared data + primitives for all three flows.
   Exposes window.OB = { ...data, ...components }
   ============================================================ */

const PRACTICE = {
  brand: 'Allia Health',
  clinician: 'Dr. Maya Ellis',
  cred: 'PsyD · Clinical Psychologist',
  mode: 'Telehealth · California',
  est: '10–12 min',
};

// Four numbered, patient-facing steps. The welcome + done screens sit
// outside the count.
const STEPS = [
  { key: 'verify',    label: "Verify it's you" },
  { key: 'details',   label: 'Your details' },
  { key: 'insurance', label: 'Insurance' },
  { key: 'consent',   label: 'Consent & forms' },
];

const PAYERS = ['Aetna', 'Anthem', 'Blue Cross Blue Shield', 'Cigna',
  'Kaiser Permanente', 'Optum', 'Oscar Health', 'UnitedHealthcare'];

const FORMS = [
  { title: 'Practice intake questionnaire', meta: '12 questions · ~6 min', kind: 'fill', done: true },
  { title: 'Informed consent for treatment', meta: 'Read & sign', kind: 'sign', done: true },
  { title: 'Telehealth consent', meta: 'Read & sign', kind: 'sign', done: false },
  { title: 'Notice of privacy practices', meta: 'Acknowledge receipt', kind: 'ack', done: false },
  { title: 'Financial responsibility', meta: 'Read & sign', kind: 'sign', done: false },
];

// Eligibility result (the happy-path "claim-ready" reveal)
const COVERAGE = {
  payer: 'Blue Cross Blue Shield',
  plan: 'PPO · Behavioral health',
  member: 'XJH-4471902',
  cpt: '90837',
  cptLabel: '60-min therapy session',
  estimate: 25,           // your cost per session
  allowed: 156,
  planPays: 131,
  youPay: 25,
  deductibleMet: true,
};

/* ---------- Icons (Iconoir-flavored line set) ---------- */
const ICONS = {
  arrowRight: 'M4 12h15M13 6l6 6-6 6',
  arrowLeft: 'M20 12H5M11 18l-6-6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7',
  mail: 'M3 6.5h18v11H3zM3.5 7l8.5 6 8.5-6',
  shield: 'M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z',
  shieldCheck: 'M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6zM8.5 12l2.5 2.5L16 9.5',
  lock: 'M6 10V8a6 6 0 0 1 12 0v2M5 10h14v10H5zM12 14v3',
  calendar: 'M3 5h18v16H3zM3 9h18M8 3v4M16 3v4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.5 3.5-6 8-6s8 2.5 8 6',
  phone: 'M5 4h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  pin: 'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  doc: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h6M9 17h6',
  pencil: 'M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
  heart: 'M12 20S4 14.5 4 8.8A4.2 4.2 0 0 1 12 6a4.2 4.2 0 0 1 8 2.8C20 14.5 12 20 12 20z',
  alert: 'M12 4l9 16H3zM12 10v4M12 17.5v.5',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.5v.5',
  refresh: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4',
  building: 'M4 21V5l8-2 8 2v16M9 9h0M9 13h0M9 17h0M15 9h0M15 13h0M15 17h0',
  chevR: 'M9 6l6 6-6 6',
};
function Icon({ name, size = 20, color = 'currentColor', stroke = 1.6, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flex: '0 0 auto', ...style }}>
      <path d={ICONS[name]} />
    </svg>
  );
}

/* ---------- Brand mark ---------- */
function Mark({ size = 28, color = '#20595F', sub }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flex: '0 0 auto', whiteSpace: 'nowrap' }}>
      <span style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
        background: 'linear-gradient(180deg,#0B3E43,#00909A)', display: 'inline-block' }} />
      <span className="serif" style={{ fontSize: size * 0.76, fontWeight: 600, color, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>Allia Health</span>
      {sub && <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase',
        color: '#2E959E', borderLeft: '1px solid #DED2C1', paddingLeft: 11, marginLeft: 2 }}>{sub}</span>}
    </span>
  );
}

/* ---------- Clinician chip ---------- */
function Clinician({ size = 44, tone = 'light' }) {
  const sub = tone === 'dark' ? 'rgba(255,255,255,.7)' : '#8C9A99';
  const name = tone === 'dark' ? '#fff' : '#18363A';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 13 }}>
      <span style={{ width: size, height: size, borderRadius: '50%', flex: '0 0 auto',
        background: 'linear-gradient(150deg,#CDBBA1,#9B8059)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', color: '#fff',
        fontFamily: 'var(--font-display)', fontSize: size * 0.4, fontWeight: 600 }}>ME</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span className="serif" style={{ fontSize: 16, fontWeight: 600, color: name, letterSpacing: 0 }}>{PRACTICE.clinician}</span>
        <span style={{ fontSize: 13, color: sub }}>{PRACTICE.cred}</span>
      </span>
    </span>
  );
}

/* ---------- Form field ---------- */
function Field({ label, hint, children, style }) {
  return (
    <label style={{ display: 'block', ...style }}>
      <span className="ob-label">{label}</span>
      {children}
      {hint && <span style={{ display: 'block', marginTop: 7, fontSize: 12.5, color: '#9B8059' }}>{hint}</span>}
    </label>
  );
}
function TextInput({ value, placeholder, mono, icon }) {
  return (
    <div style={{ position: 'relative' }}>
      {icon && <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#B9AE99' }}><Icon name={icon} size={18} /></span>}
      <input className={'ob-input' + (mono ? ' mono' : '')} defaultValue={value} placeholder={placeholder}
        style={icon ? { paddingLeft: 42 } : undefined} readOnly />
    </div>
  );
}
function SelectField({ value, placeholder, options }) {
  const isP = !value;
  return (
    <select className={'ob-select' + (isP ? ' placeholder' : '')} defaultValue={value || ''}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

/* ---------- OTP row ---------- */
function OtpRow({ value = '4 8 2' }) {
  const digits = String(value).replace(/\s/g, '').split('');
  return (
    <div className="ob-otp">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const d = digits[i];
        const cur = i === digits.length;
        return (
          <div key={i} className={'cell' + (d ? ' filled' : cur ? ' cursor' : '')}>
            {d || (cur ? <span className="caret" /> : '')}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Badge ---------- */
function Badge({ tone = 'teal', icon, children }) {
  const T = {
    teal:   { bg: '#E5F8F8', fg: '#1F5F66', dot: '#2E959E' },
    green:  { bg: '#E3FAE1', fg: '#017737', dot: '#119143' },
    amber:  { bg: '#FFF7D6', fg: '#8A6B00', dot: '#FFAB00' },
    sand:   { bg: '#F1EADD', fg: '#786345', dot: '#AC8E63' },
    inkonteal: { bg: 'rgba(255,255,255,.16)', fg: '#fff', dot: '#74D1D4' },
  }[tone];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap',
      fontSize: 12.5, fontWeight: 600, color: T.fg, background: T.bg,
      padding: '6px 12px', borderRadius: 999 }}>
      {icon ? <Icon name={icon} size={14} color={T.dot} stroke={2} />
            : <span style={{ width: 7, height: 7, borderRadius: '50%', background: T.dot }} />}
      {children}
    </span>
  );
}

/* ---------- Coverage breakdown bars ---------- */
function CoverageBars({ tone = 'light' }) {
  const rows = [
    { label: 'Your plan allows', val: COVERAGE.allowed, col: '#CDBBA1' },
    { label: 'Insurance pays', val: COVERAGE.planPays, col: '#2E959E' },
    { label: 'You pay per session', val: COVERAGE.youPay, col: '#119143', strong: true },
  ];
  const max = COVERAGE.allowed;
  const track = tone === 'dark' ? 'rgba(255,255,255,.12)' : '#EFE9DF';
  const lab = tone === 'dark' ? 'rgba(255,255,255,.82)' : '#3C5458';
  const num = tone === 'dark' ? '#fff' : '#18363A';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {rows.map((r) => (
        <div key={r.label} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 52px', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 13.5, color: lab, fontWeight: r.strong ? 600 : 400 }}>{r.label}</span>
          <div style={{ height: 12, background: track, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${(r.val / max) * 100}%`, background: r.col, borderRadius: 999 }} />
          </div>
          <span className="mono" style={{ fontSize: 14, fontWeight: 500, color: num, textAlign: 'right' }}>${r.val}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------- Forms checklist row ---------- */
function TaskRow({ form, tone = 'light' }) {
  const line = tone === 'dark' ? 'rgba(255,255,255,.14)' : '#EDE6D9';
  const title = tone === 'dark' ? '#fff' : '#18363A';
  const meta = tone === 'dark' ? 'rgba(255,255,255,.6)' : '#9B8059';
  const kindIcon = { fill: 'doc', sign: 'pencil', ack: 'shieldCheck' }[form.kind];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '17px 0', borderTop: `1px solid ${line}` }}>
      <span className={'ob-check' + (form.done ? ' on' : '')}>
        {form.done && <Icon name="check" size={14} color="#fff" stroke={2.4} />}
      </span>
      <span style={{ flex: 1 }}>
        <span style={{ display: 'block', fontSize: 15.5, fontWeight: 600, color: title }}>{form.title}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 3, fontSize: 13, color: meta }}>
          <Icon name={kindIcon} size={13} color={meta} /> {form.meta}
        </span>
      </span>
      {form.done
        ? <span style={{ fontSize: 13, fontWeight: 600, color: '#119143' }}>Signed</span>
        : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13.5, fontWeight: 600, color: '#2E959E' }}>
            {form.kind === 'ack' ? 'Review' : 'Open'} <Icon name="chevR" size={14} color="#2E959E" />
          </span>}
    </div>
  );
}

/* ---------- numbered step pill row (text style chosen by user) ---------- */
function StepText({ idx, tone = 'light' }) {
  // idx is 1-based numbered step; show "Step N of 4 · Label"
  const s = STEPS[idx - 1];
  const muted = tone === 'dark' ? 'rgba(255,255,255,.55)' : '#9B8059';
  const strong = tone === 'dark' ? '#fff' : '#18363A';
  return (
    <span className="ob-step" style={{ color: muted }}>
      Step <b style={{ color: strong }}>{idx}</b> <span className="of">of {STEPS.length}</span>
      <span style={{ color: muted, margin: '0 2px' }}>·</span>
      <span style={{ color: strong, fontWeight: 600 }}>{s.label}</span>
    </span>
  );
}

window.OB = {
  PRACTICE, STEPS, PAYERS, FORMS, COVERAGE,
  Icon, Mark, Clinician, Field, TextInput, SelectField, OtpRow, Badge,
  CoverageBars, TaskRow, StepText,
};

})();
