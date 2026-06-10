;(function(){
/* App — assembles the canvas. Loaded last, after design-canvas + kit + flows. */
const SCREENS = [
  ['entry',       'Practice entry',            860],
  ['identity',    'Identity bootstrap',        760],
  ['otp',         'OTP verification',          720],
  ['profile',     'Profile & demographics',    940],
  ['insurance',   'Insurance entry',           800],
  ['eligibility', 'Eligibility — claim-ready', 880],
  ['fallback',    'Enrollment fallback',       900],
  ['forms',       'Forms & consent',           860],
  ['done',        "You're all set",            900],
];
const MOBILE_STEPS = ['entry', 'identity', 'otp', 'insurance', 'eligibility', 'forms', 'done'];
const labelOf = (s) => (SCREENS.find((x) => x[0] === s) || [s, s])[1];

function Row({ prefix, title, subtitle, Flow, width }) {
  return (
    <DCSection id={prefix} title={title} subtitle={subtitle}>
      {SCREENS.map(([step, label, h], i) => (
        <DCArtboard key={step} id={prefix + '-' + step} label={`${prefix}${i + 1} · ${label}`} width={width} height={h}>
          <Flow step={step} />
        </DCArtboard>
      ))}
    </DCSection>
  );
}

function App() {
  return (
    <DesignCanvas>
      <Row prefix="A" Flow={FlowA} width={1080}
        title="Direction A · Guided" subtitle="One calm task per screen · centered card on warm sand" />
      <DCSection id="mobile" title="Direction A · Mobile" subtitle="Same flow, responsive — how it reflows on a phone">
        {MOBILE_STEPS.map((step, i) => (
          <DCArtboard key={step} id={'M-' + step} label={`M${i + 1} · ${labelOf(step)}`} width={390} height={820}>
            <FlowA step={step} mobile />
          </DCArtboard>
        ))}
      </DCSection>
    </DesignCanvas>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);

})();
