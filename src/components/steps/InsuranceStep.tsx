import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { Field } from "../common/Field";
import type {
  EligibilityResult,
  PayerOption,
  PaymentMethod,
} from "../../types/onboarding";

interface InsuranceStepProps {
  paymentMethod: PaymentMethod;
  payerId: string;
  memberId: string;
  payers: PayerOption[];
  selectedPayer: PayerOption | null;
  eligibilityResult: EligibilityResult | null;
  statusMessage: string;
  onMethodChange: (method: PaymentMethod) => void;
  onPayerChange: (payerId: string) => void;
  onMemberIdChange: (memberId: string) => void;
  onRunCheck: () => void;
}

export function InsuranceStep({
  paymentMethod,
  payerId,
  memberId,
  payers,
  selectedPayer,
  eligibilityResult,
  statusMessage,
  onMethodChange,
  onPayerChange,
  onMemberIdChange,
  onRunCheck,
}: InsuranceStepProps) {
  return (
    <section>
      <h1 className="serif ob-title">Add your insurance</h1>
      <p className="ob-subtitle">
        We’ll check your coverage in real time, then evaluate whether your payer
        requires enrollment before claims can be submitted.
      </p>

      <div className="ob-radio-row">
        <label className="ob-radio">
          <input
            type="radio"
            checked={paymentMethod === "insurance"}
            onChange={() => onMethodChange("insurance")}
          />
          Insurance
        </label>
        <label className="ob-radio">
          <input
            type="radio"
            checked={paymentMethod === "self_pay"}
            onChange={() => onMethodChange("self_pay")}
          />
          Self-pay
        </label>
      </div>

      {paymentMethod === "insurance" ? (
        <>
          <div className="ob-stack">
            <Field label="Insurance company">
              <select
                className="ob-select"
                value={payerId}
                onChange={(event) => onPayerChange(event.target.value)}
              >
                <option value="">Select a payer</option>
                {payers.map((payer) => (
                  <option key={payer.id} value={payer.id}>
                    {payer.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Member ID">
              <input
                className="ob-input mono"
                value={memberId}
                onChange={(event) => onMemberIdChange(event.target.value)}
                placeholder="XJH-4471902"
              />
            </Field>

            {selectedPayer && (
              <div className="ob-inline-actions">
                <Badge tone="sand">
                  Eligibility: {selectedPayer.transactionSupport.eligibilityCheck}
                </Badge>
                <Badge tone="sand">
                  Claim submission:{" "}
                  {selectedPayer.transactionSupport.claimSubmission}
                </Badge>
              </div>
            )}
          </div>

          <Button block onClick={onRunCheck}>
            Check my coverage
          </Button>
        </>
      ) : (
        <div className="ob-note">
          <Badge tone="teal">Self-pay selected</Badge>
          <p>
            Insurance checks are skipped. You can continue onboarding as self-pay
            and update insurance later.
          </p>
        </div>
      )}

      {statusMessage && <p className="ob-status">{statusMessage}</p>}

      {eligibilityResult && (
        <article className="ob-result">
          <div className="ob-inline-actions">
            <Badge tone={eligibilityResult.clearToBillInsurance ? "green" : "amber"}>
              {eligibilityResult.clearToBillInsurance
                ? "Claim-ready"
                : "Manual review"}
            </Badge>
          </div>
          <h3 className="serif">Coverage summary</h3>
          <ul>
            <li>
              Payer: <strong>{eligibilityResult.payerName}</strong>
            </li>
            <li>
              Coverage status: <strong>{eligibilityResult.coverageStatus}</strong>
            </li>
            <li>
              Enrollment state: <strong>{eligibilityResult.enrollmentState}</strong>
            </li>
            <li>
              Estimated copay: <strong>{eligibilityResult.copay}</strong>
            </li>
            <li>
              Deductible: <strong>{eligibilityResult.deductible}</strong>
            </li>
          </ul>
          <p>{eligibilityResult.nextAction}</p>
        </article>
      )}
    </section>
  );
}
