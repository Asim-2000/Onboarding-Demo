;(function(){
/* ============================================================
   Direction A — "Guided"
   One calm task per screen on warm sand; a centered white card.
   <FlowA step="entry|identity|otp|profile|insurance|
                eligibility|fallback|forms|done" />
   ============================================================ */
const { Icon, Mark, Clinician, Field, TextInput, SelectField, OtpRow, Badge,
  CoverageBars, TaskRow, StepText, PRACTICE, PAYERS, FORMS, COVERAGE } = window.OB;

const AMobileCtx = React.createContext(false);

function AShell({ stepIdx, card, children, footer = true, accent }) {
  const mobile = React.useContext(AMobileCtx);
  return (
    <div className="ob" style={{ background: '#F1EFE9' }}>
      {/* top bar */}
      <div style={{ height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: mobile ? '0 18px' : '0 32px', borderBottom: '1px solid #E7E0D4', background: 'rgba(245,243,238,.7)' }}>
        <Mark size={mobile ? 22 : 26} />
        {stepIdx
          ? <StepText idx={stepIdx} />
          : <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, color: '#9B8059', fontWeight: 500, whiteSpace: 'nowrap' }}>
              <Icon name="lock" size={15} color="#9B8059" /> Private &amp; secure
            </span>}
      </div>
      {/* stage */}
      <div style={{ position: 'absolute', top: 62, left: 0, right: 0, bottom: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: mobile ? 'flex-start' : 'center', padding: mobile ? '20px 14px' : '32px 24px' }}>
        <div style={{ width: mobile ? '100%' : (card || 560), background: accent || '#fff', borderRadius: mobile ? 16 : 18,
          border: accent ? 'none' : '1px solid #ECE5D8',
          boxShadow: accent ? '0 30px 70px -24px rgba(11,62,67,.45)' : '0 24px 50px -28px rgba(42,54,71,.20), 0 2px 6px rgba(42,54,71,.04)',
          padding: mobile ? '28px 24px' : '40px 44px' }}>
          {children}
        </div>
        {footer && (
          <div style={{ marginTop: 22, display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#9B8059', textAlign: 'center' }}>
            <Icon name="shieldCheck" size={14} color="#AC8E63" /> Secured by Allia Health · HIPAA-compliant
          </div>
        )}
      </div>
    </div>
  );
}

const aH = (t) => <h1 className="serif" style={{ fontSize: 30, lineHeight: 1.12, fontWeight: 600, margin: 0 }}>{t}</h1>;
const aSub = (t, mt = 14) => <p style={{ fontSize: 16, lineHeight: 1.55, color: '#5A6B6A', margin: `${mt}px 0 0` }}>{t}</p>;
const aPrimary = (label, icon = 'arrowRight') => (
  <button className="ob-btn ob-btn-primary ob-btn-block" style={{ marginTop: 28, padding: '15px 24px', fontSize: 16 }}>
    {label} <Icon name={icon} size={18} color="#fff" stroke={2} />
  </button>
);

function AMeta({ icon, children }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#5A6B6A' }}>
      <Icon name={icon} size={16} color="#2E959E" /> {children}
    </span>
  );
}

function AOption({ icon, title, body, on, rec }) {
  return (
    <div style={{ display: 'flex', gap: 14, padding: '16px 16px', borderRadius: 12,
      border: `1.5px solid ${on ? '#2E959E' : '#E7E0D4'}`, background: on ? '#F2FBFB' : '#fff',
      boxShadow: on ? '0 0 0 4px rgba(46,149,158,.10)' : 'none' }}>
      <span style={{ width: 38, height: 38, flex: '0 0 auto', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: on ? '#E5F8F8' : '#F1EADD' }}>
        <Icon name={icon} size={19} color={on ? '#1F5F66' : '#9B8059'} />
      </span>
      <span style={{ flex: 1 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="serif" style={{ fontSize: 16.5, fontWeight: 600 }}>{title}</span>
          {rec && <Badge tone="teal">Recommended</Badge>}
        </span>
        <span style={{ display: 'block', marginTop: 5, fontSize: 13.5, lineHeight: 1.5, color: '#6B7B7A' }}>{body}</span>
      </span>
      <span style={{ width: 22, height: 22, flex: '0 0 auto', borderRadius: '50%', marginTop: 2,
        border: `1.5px solid ${on ? '#2E959E' : '#CFC4B0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {on && <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#2E959E' }} />}
      </span>
    </div>
  );
}

function ARender(step) {
  switch (step) {

    case 'entry':
      return (
        <AShell card={580}>
          <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#2E959E' }}>Your invitation</span>
          <div style={{ marginTop: 18, marginBottom: 22, paddingBottom: 22, borderBottom: '1px solid #EDE6D9' }}>
            <Clinician size={46} />
          </div>
          {aH("Let's get you ready for your first session.")}
          {aSub('A few quick steps — verify your identity, add your details and insurance, then sign your intake forms. Everything you enter goes straight onto your chart.')}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 22 }}>
            <AMeta icon="clock">About {PRACTICE.est}</AMeta>
            <AMeta icon="doc">Insurance card handy</AMeta>
            <AMeta icon="shield">Private &amp; secure</AMeta>
          </div>
          {aPrimary('Get started')}
          <p style={{ fontSize: 13, color: '#9B8059', margin: '16px 0 0', textAlign: 'center' }}>
            You can pause and resume anytime from the link in your email.
          </p>
        </AShell>
      );

    case 'identity':
      return (
        <AShell stepIdx={1} card={520}>
          {aH("Let's verify it's you")}
          {aSub('Enter the email your invitation was sent to. We’ll send a 6-digit code to confirm.')}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
            <Field label="Email"><TextInput value="jordan.avery@gmail.com" icon="mail" /></Field>
            <Field label="Date of birth"><TextInput value="03 / 14 / 1991" icon="calendar" /></Field>
            <Field label="Mobile phone" hint="We’ll text your code here."><TextInput value="(415) 555-0142" icon="phone" /></Field>
          </div>
          {aPrimary('Send my code')}
        </AShell>
      );

    case 'otp':
      return (
        <AShell stepIdx={1} card={520}>
          {aH('Enter your code')}
          <p style={{ fontSize: 16, lineHeight: 1.55, color: '#5A6B6A', margin: '14px 0 0' }}>
            We sent a 6-digit code to <strong style={{ color: '#18363A' }}>jordan•••@gmail.com</strong>.{' '}
            <span className="ob-link">Use a different email</span>
          </p>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}><OtpRow value="4 8 2" /></div>
          <div style={{ marginTop: 22, textAlign: 'center', fontSize: 13.5, color: '#9B8059' }}>
            Didn’t get it? Resend in <span className="mono" style={{ color: '#18363A' }}>0:24</span>
          </div>
          {aPrimary('Verify &amp; continue')}
        </AShell>
      );

    case 'profile':
      return (
        <AShell stepIdx={2} card={620}>
          {aH('A few details for your chart')}
          {aSub('Your legal information is used for insurance and your clinical record.', 12)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 20px', marginTop: 24 }}>
            <Field label="Legal first name"><TextInput value="Jordan" /></Field>
            <Field label="Legal last name"><TextInput value="Avery" /></Field>
            <Field label="Date of birth">
              <div style={{ position: 'relative' }}>
                <TextInput value="03 / 14 / 1991" />
                <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)' }}><Icon name="check" size={16} color="#119143" stroke={2.4} /></span>
              </div>
            </Field>
            <Field label="Sex (for insurance)"><SelectField value="Female" options={['Female', 'Male', 'X / Non-binary']} /></Field>
            <Field label="Pronouns"><SelectField value="she / her" options={['she / her', 'he / him', 'they / them', 'Prefer to self-describe']} /></Field>
            <Field label="Preferred name"><TextInput value="Jordan" /></Field>
            <Field label="Home address" style={{ gridColumn: '1 / -1' }}><TextInput value="2140 Fillmore St, San Francisco, CA 94115" icon="pin" /></Field>
            <Field label="Emergency contact"><TextInput value="Sam Avery" /></Field>
            <Field label="Emergency phone"><TextInput value="(415) 555-0188" /></Field>
          </div>
          {aPrimary('Continue')}
        </AShell>
      );

    case 'insurance':
      return (
        <AShell stepIdx={3} card={520}>
          {aH('Add your insurance')}
          {aSub('We’ll check your coverage with your plan in real time, so you know your cost before your first session.')}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 24 }}>
            <Field label="Insurance company"><SelectField value="Blue Cross Blue Shield" options={PAYERS} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
              <Field label="Member ID"><TextInput value="XJH-4471902" mono /></Field>
              <Field label="Group #"><TextInput value="884120" mono /></Field>
            </div>
            <Field label="Policy holder"><SelectField value="Myself" options={['Myself', 'Spouse / partner', 'Parent', 'Other']} /></Field>
          </div>
          <button className="ob-btn ob-btn-primary ob-btn-block" style={{ marginTop: 26, padding: '15px 24px', fontSize: 16 }}>
            <Icon name="shield" size={18} color="#fff" stroke={2} /> Check my coverage
          </button>
          <p style={{ fontSize: 13.5, color: '#9B8059', margin: '16px 0 0', textAlign: 'center' }}>
            Rather not use insurance? <span className="ob-link">Pay out of pocket</span>
          </p>
        </AShell>
      );

    case 'eligibility':
      return (
        <AShell card={560} footer={true} accent="#18363A">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Badge tone="green" icon="check">Claim-ready</Badge>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: 'rgba(255,255,255,.6)' }}>
              <Icon name="shieldCheck" size={14} color="#74D1D4" /> Verified just now
            </span>
          </div>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,.72)', margin: '26px 0 0' }}>Your estimated cost</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
            <span className="serif" style={{ fontSize: 64, fontWeight: 600, color: '#fff', letterSpacing: '-.02em', lineHeight: 1 }}>${COVERAGE.estimate}</span>
            <span style={{ fontSize: 16, color: 'rgba(255,255,255,.75)' }}>per session</span>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.5, color: 'rgba(255,255,255,.8)', margin: '14px 0 0' }}>
            <strong style={{ color: '#fff' }}>{COVERAGE.payer}</strong> {COVERAGE.plan.toLowerCase()} — your deductible is met, so you owe a {COVERAGE.youPay} copay for each {COVERAGE.cptLabel}.
          </p>
          <div style={{ height: 1, background: 'rgba(255,255,255,.14)', margin: '26px 0 24px' }} />
          <CoverageBars tone="dark" />
          <button className="ob-btn ob-btn-block" style={{ marginTop: 30, padding: '15px 24px', fontSize: 16, background: '#fff', color: '#18363A' }}>
            Continue to consent forms <Icon name="arrowRight" size={18} color="#18363A" stroke={2} />
          </button>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', margin: '14px 0 0', textAlign: 'center', lineHeight: 1.5 }}>
            Estimate from a live eligibility check (Stedi). Final cost depends on claims your plan processes.
          </p>
        </AShell>
      );

    case 'fallback':
      return (
        <AShell stepIdx={3} card={580}>
          <Badge tone="amber" icon="alert">One more step before we can bill</Badge>
          <h1 className="serif" style={{ fontSize: 27, lineHeight: 1.16, fontWeight: 600, margin: '18px 0 0' }}>
            Your plan needs us to enroll first
          </h1>
          {aSub(`${COVERAGE.payer} requires Allia to finish payer enrollment before we can submit claims for you — usually 2–3 weeks. You can still start care today.`, 12)}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
            <AOption icon="heart" title="Start now — self-pay for now" rec on
              body="Pay $90 / session. The moment enrollment clears we switch you to insurance and refund the difference." />
            <AOption icon="clock" title="Wait for enrollment"
              body="We’ll email you the day your plan is ready. No sessions are billed until then." />
            <AOption icon="phone" title="Talk to our billing team"
              body="Have a question first? A specialist will reach out within one business day." />
          </div>
          {aPrimary('Continue')}
        </AShell>
      );

    case 'forms': {
      const doneN = FORMS.filter((f) => f.done).length;
      return (
        <AShell stepIdx={4} card={600}>
          {aH('Sign your intake forms')}
          {aSub('Allia files each of these to your record automatically once you sign.', 12)}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 22 }}>
            <div style={{ flex: 1, height: 6, background: '#E7DFD0', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ width: `${(doneN / FORMS.length) * 100}%`, height: '100%', background: '#2E959E', borderRadius: 999 }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#9B8059' }}>{doneN} of {FORMS.length} done</span>
          </div>
          <div style={{ marginTop: 8 }}>
            {FORMS.map((f) => <TaskRow key={f.title} form={f} />)}
          </div>
          {aPrimary('Open next form')}
        </AShell>
      );
    }

    case 'done':
      return (
        <AShell footer={true} card={560}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ width: 66, height: 66, borderRadius: '50%', background: '#E3FAE1', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={34} color="#119143" stroke={2.2} />
            </span>
            <h1 className="serif" style={{ fontSize: 32, fontWeight: 600, margin: '22px 0 0' }}>You’re all set</h1>
            <p style={{ fontSize: 16, lineHeight: 1.55, color: '#5A6B6A', margin: '12px auto 0', maxWidth: 420 }}>
              Your information is on your chart and {PRACTICE.clinician} has been notified. You’re ready to schedule your first session.
            </p>
          </div>
          <div style={{ marginTop: 28, background: '#F7F4EF', border: '1px solid #ECE5D8', borderRadius: 14, padding: '8px 20px' }}>
            {[
              ['Identity verified', 'Jordan Avery'],
              ['Details saved to chart', 'Complete'],
              ['Insurance', 'Claim-ready · $25/session'],
              ['Intake forms', '5 of 5 signed'],
              ['Added to Allia Health record', 'MRN 100482'],
            ].map((r, i) => (
              <div key={r[0]} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderTop: i ? '1px solid #ECE5D8' : 'none' }}>
                <Icon name="check" size={17} color="#119143" stroke={2.4} />
                <span style={{ flex: 1, fontSize: 14.5, color: '#3C5458' }}>{r[0]}</span>
                <span className="mono" style={{ fontSize: 12.5, color: '#9B8059' }}>{r[1]}</span>
              </div>
            ))}
          </div>
          <button className="ob-btn ob-btn-primary ob-btn-block" style={{ marginTop: 24, padding: '15px 24px', fontSize: 16 }}>
            Schedule my first session <Icon name="arrowRight" size={18} color="#fff" stroke={2} />
          </button>
        </AShell>
      );

    default:
      return <AShell card={520}>{aH('—')}</AShell>;
  }
}
function FlowA({ step, mobile }) {
  return <AMobileCtx.Provider value={!!mobile}>{ARender(step)}</AMobileCtx.Provider>;
}
window.FlowA = FlowA;

})();
