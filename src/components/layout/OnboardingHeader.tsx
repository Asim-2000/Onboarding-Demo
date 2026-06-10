import type { PracticeInfo } from "../../types/onboarding";

interface OnboardingHeaderProps {
  practice: PracticeInfo;
  currentStep: number;
  totalSteps: number;
}

export function OnboardingHeader({
  practice,
  currentStep,
  totalSteps,
}: OnboardingHeaderProps) {
  return (
    <header className="ob-topbar">
      <div className="ob-brand">
        <span className="ob-mark" />
        <span className="ob-brand-name serif">{practice.name}</span>
      </div>
      <span className="ob-step-meta">
        Step <b>{Math.min(currentStep + 1, totalSteps)}</b>
        <span className="of">of {totalSteps}</span>
      </span>
    </header>
  );
}
