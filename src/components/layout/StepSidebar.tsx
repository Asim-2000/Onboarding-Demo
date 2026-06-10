interface StepSidebarProps {
  labels: readonly string[];
  currentStep: number;
}

export function StepSidebar({ labels, currentStep }: StepSidebarProps) {
  return (
    <aside className="ob-sidebar">
      {labels.map((label, index) => {
        const isCurrent = index === currentStep;
        const isComplete = index < currentStep;
        return (
          <div
            key={label}
            className={[
              "ob-step-item",
              isCurrent ? "current" : "",
              isComplete ? "done" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="ob-step-dot">{index + 1}</span>
            <span>{label}</span>
          </div>
        );
      })}
    </aside>
  );
}
