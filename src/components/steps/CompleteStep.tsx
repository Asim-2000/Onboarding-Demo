import { Button } from "../common/Button";
import type { EligibilityResult, PaymentMethod, PracticeInfo } from "../../types/onboarding";

interface CompleteStepProps {
  practice: PracticeInfo;
  completedAt: string | null;
  paymentMethod: PaymentMethod;
  eligibilityResult: EligibilityResult | null;
  onRestart: () => void;
}

export function CompleteStep({
  practice,
  completedAt,
  paymentMethod,
  eligibilityResult,
  onRestart,
}: CompleteStepProps) {
  return (
    <section>
      <h1 className="serif ob-title">You’re all set</h1>
      <p className="ob-subtitle">
        Your information is queued for charting and {practice.clinician} has been
        notified.
      </p>

      <div className="ob-review-grid">
        <article className="ob-review-card">
          <h3>Completed at</h3>
          <p>{completedAt ?? "N/A"}</p>
        </article>
        <article className="ob-review-card">
          <h3>Billing disposition</h3>
          <p>
            {paymentMethod === "self_pay"
              ? "Self-pay"
              : eligibilityResult?.clearToBillInsurance
                ? "Insurance claim-ready"
                : "Insurance pending review"}
          </p>
        </article>
        <article className="ob-review-card">
          <h3>EHR destination</h3>
          <p>{practice.ehrProvider}</p>
        </article>
      </div>

      <div className="ob-stack">
        <Button block variant="secondary" onClick={onRestart}>
          Start over
        </Button>
      </div>
    </section>
  );
}
