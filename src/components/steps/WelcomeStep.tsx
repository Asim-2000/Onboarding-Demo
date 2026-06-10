import { Button } from "../common/Button";
import type { PracticeInfo } from "../../types/onboarding";

interface WelcomeStepProps {
  practice: PracticeInfo;
  onContinue: () => void;
}

export function WelcomeStep({ practice, onContinue }: WelcomeStepProps) {
  return (
    <section>
      <span className="ob-overline">Your invitation</span>
      <div className="ob-clinician-card">
        <div className="ob-avatar">ME</div>
        <div>
          <p className="ob-clinician-name serif">{practice.clinician}</p>
          <p className="ob-clinician-meta">{practice.credentials}</p>
        </div>
      </div>

      <h1 className="serif ob-title">Let’s get you ready for your first session.</h1>
      <p className="ob-subtitle">
        A few quick steps — verify your identity, add your details and insurance,
        then sign your intake forms. Everything you enter goes straight onto your
        chart.
      </p>

      <div className="ob-meta-grid">
        <span>{practice.mode}</span>
        <span>About {practice.estimateTime}</span>
        <span>Private and secure</span>
      </div>

      <Button block onClick={onContinue}>
        Get started
      </Button>
    </section>
  );
}
