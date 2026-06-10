import type {
  EligibilityResult,
  PaymentMethod,
  ProfileForm,
} from "../../types/onboarding";

interface ReviewStepProps {
  email: string;
  otpVerified: boolean;
  profile: ProfileForm;
  paymentMethod: PaymentMethod;
  eligibilityResult: EligibilityResult | null;
  completedTaskCount: number;
  totalTaskCount: number;
}

export function ReviewStep({
  email,
  otpVerified,
  profile,
  paymentMethod,
  eligibilityResult,
  completedTaskCount,
  totalTaskCount,
}: ReviewStepProps) {
  return (
    <section>
      <h1 className="serif ob-title">Review before submit</h1>
      <p className="ob-subtitle">
        Confirm your onboarding details before we mark your chart ready.
      </p>

      <div className="ob-review-grid">
        <article className="ob-review-card">
          <h3>Patient account</h3>
          <p>{email || "Not provided"}</p>
          <p>{otpVerified ? "Identity verified" : "Identity not verified"}</p>
        </article>
        <article className="ob-review-card">
          <h3>Demographics</h3>
          <p>
            {profile.firstName} {profile.lastName}
          </p>
          <p>
            {profile.city}, {profile.state} {profile.zipCode}
          </p>
        </article>
        <article className="ob-review-card">
          <h3>Insurance path</h3>
          <p>{paymentMethod === "insurance" ? "Insurance" : "Self-pay"}</p>
          <p>
            {eligibilityResult
              ? `${eligibilityResult.payerName} · ${eligibilityResult.clearToBillInsurance ? "Claim-ready" : "Needs manual review"}`
              : "No eligibility result"}
          </p>
        </article>
        <article className="ob-review-card">
          <h3>Intake forms</h3>
          <p>
            {completedTaskCount} of {totalTaskCount} tasks completed
          </p>
        </article>
      </div>

      <article className="ob-note">
        <h3 className="serif">Mock finalization behavior</h3>
        <ul>
          <li>Would create or update patient in EHR.</li>
          <li>Would submit intake packet and signed forms to chart.</li>
          <li>Would notify clinician that patient is onboarding-complete.</li>
        </ul>
      </article>
    </section>
  );
}
