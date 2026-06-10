import { Button } from "../common/Button";
import { Field } from "../common/Field";

interface VerifyIdentityStepProps {
  email: string;
  otp: string;
  otpSent: boolean;
  otpVerified: boolean;
  statusMessage: string;
  onEmailChange: (value: string) => void;
  onOtpChange: (value: string) => void;
  onSendOtp: () => void;
  onVerifyOtp: () => void;
}

export function VerifyIdentityStep({
  email,
  otp,
  otpSent,
  otpVerified,
  statusMessage,
  onEmailChange,
  onOtpChange,
  onSendOtp,
  onVerifyOtp,
}: VerifyIdentityStepProps) {
  return (
    <section>
      <h1 className="serif ob-title">Let’s verify it’s you</h1>
      <p className="ob-subtitle">
        Enter the email your invitation was sent to. We’ll send a six-digit code
        to confirm.
      </p>

      <div className="ob-stack">
        <Field label="Email">
          <input
            className="ob-input"
            type="email"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            placeholder="patient@example.com"
          />
        </Field>

        <Button variant="secondary" onClick={onSendOtp}>
          Send my code
        </Button>

        <Field label="One-time code" hint={otpSent ? "Code sent to your email." : undefined}>
          <input
            className="ob-input mono"
            type="text"
            value={otp}
            onChange={(event) => onOtpChange(event.target.value)}
            placeholder="123456"
          />
        </Field>
      </div>

      <div className="ob-inline-actions">
        <Button variant="primary" onClick={onVerifyOtp}>
          Verify and continue
        </Button>
        {otpVerified && <span className="ob-pill success">Verified</span>}
      </div>

      {statusMessage && <p className="ob-status">{statusMessage}</p>}
    </section>
  );
}
