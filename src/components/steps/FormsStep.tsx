import { Field } from "../common/Field";
import type { IntakeAnswers, RequiredTask } from "../../types/onboarding";

interface FormsStepProps {
  tasks: RequiredTask[];
  taskStatus: Record<string, boolean>;
  intakeAnswers: IntakeAnswers;
  onToggleTask: (taskId: string) => void;
  onIntakeChange: <K extends keyof IntakeAnswers>(key: K, value: string) => void;
}

export function FormsStep({
  tasks,
  taskStatus,
  intakeAnswers,
  onToggleTask,
  onIntakeChange,
}: FormsStepProps) {
  const completed = tasks.filter((task) => taskStatus[task.id]).length;

  return (
    <section>
      <h1 className="serif ob-title">Sign your intake forms</h1>
      <p className="ob-subtitle">
        Allia files each of these to your record automatically once completed.
      </p>

      <div className="ob-progress-row">
        <div className="ob-progress-track">
          <div
            className="ob-progress-fill"
            style={{ width: `${(completed / tasks.length) * 100}%` }}
          />
        </div>
        <span className="ob-progress-label">
          {completed} of {tasks.length} done
        </span>
      </div>

      <div className="ob-task-list">
        {tasks.map((task) => (
          <label key={task.id} className="ob-task-row">
            <input
              type="checkbox"
              checked={taskStatus[task.id]}
              onChange={() => onToggleTask(task.id)}
            />
            <span>{task.label}</span>
          </label>
        ))}
      </div>

      <div className="ob-stack">
        <Field label="Presenting concern">
          <textarea
            className="ob-input ob-textarea"
            value={intakeAnswers.presentingConcern}
            onChange={(event) =>
              onIntakeChange("presentingConcern", event.target.value)
            }
            placeholder="What brings you to treatment right now?"
          />
        </Field>
        <Field label="Treatment goals">
          <textarea
            className="ob-input ob-textarea"
            value={intakeAnswers.treatmentGoals}
            onChange={(event) => onIntakeChange("treatmentGoals", event.target.value)}
            placeholder="What outcomes are most important to you?"
          />
        </Field>
      </div>
    </section>
  );
}
