import { Field } from "../common/Field";
import type { ProfileForm } from "../../types/onboarding";

interface ProfileStepProps {
  profile: ProfileForm;
  onFieldChange: <K extends keyof ProfileForm>(key: K, value: string) => void;
}

export function ProfileStep({ profile, onFieldChange }: ProfileStepProps) {
  return (
    <section>
      <h1 className="serif ob-title">A few details for your chart</h1>
      <p className="ob-subtitle">
        Your legal information is used for insurance and your clinical record.
      </p>

      <div className="ob-form-grid">
        <Field label="Legal first name">
          <input
            className="ob-input"
            value={profile.firstName}
            onChange={(event) => onFieldChange("firstName", event.target.value)}
          />
        </Field>

        <Field label="Legal last name">
          <input
            className="ob-input"
            value={profile.lastName}
            onChange={(event) => onFieldChange("lastName", event.target.value)}
          />
        </Field>

        <Field label="Date of birth">
          <input
            className="ob-input"
            type="date"
            value={profile.dateOfBirth}
            onChange={(event) => onFieldChange("dateOfBirth", event.target.value)}
          />
        </Field>

        <Field label="Phone number">
          <input
            className="ob-input"
            value={profile.phoneNumber}
            onChange={(event) => onFieldChange("phoneNumber", event.target.value)}
            placeholder="(415) 555-0142"
          />
        </Field>

        <Field label="Sex (for insurance)">
          <select
            className="ob-select"
            value={profile.sexForInsurance}
            onChange={(event) => onFieldChange("sexForInsurance", event.target.value)}
          >
            <option value="">Select</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="x">X / Non-binary</option>
          </select>
        </Field>

        <Field label="Pronouns">
          <select
            className="ob-select"
            value={profile.pronouns}
            onChange={(event) => onFieldChange("pronouns", event.target.value)}
          >
            <option value="">Select</option>
            <option value="she/her">she / her</option>
            <option value="he/him">he / him</option>
            <option value="they/them">they / them</option>
            <option value="self-describe">Prefer to self-describe</option>
          </select>
        </Field>

        <Field label="Preferred name">
          <input
            className="ob-input"
            value={profile.preferredName}
            onChange={(event) => onFieldChange("preferredName", event.target.value)}
          />
        </Field>

        <Field label="Home address" className="full">
          <input
            className="ob-input"
            value={profile.address}
            onChange={(event) => onFieldChange("address", event.target.value)}
          />
        </Field>

        <Field label="City">
          <input
            className="ob-input"
            value={profile.city}
            onChange={(event) => onFieldChange("city", event.target.value)}
          />
        </Field>

        <Field label="State">
          <input
            className="ob-input"
            value={profile.state}
            onChange={(event) => onFieldChange("state", event.target.value)}
          />
        </Field>

        <Field label="ZIP code">
          <input
            className="ob-input"
            value={profile.zipCode}
            onChange={(event) => onFieldChange("zipCode", event.target.value)}
          />
        </Field>

        <Field label="Emergency contact name">
          <input
            className="ob-input"
            value={profile.emergencyContactName}
            onChange={(event) =>
              onFieldChange("emergencyContactName", event.target.value)
            }
          />
        </Field>

        <Field label="Emergency contact phone">
          <input
            className="ob-input"
            value={profile.emergencyContactPhone}
            onChange={(event) =>
              onFieldChange("emergencyContactPhone", event.target.value)
            }
          />
        </Field>

        <Field label="Emergency relationship">
          <input
            className="ob-input"
            value={profile.emergencyContactRelationship}
            onChange={(event) =>
              onFieldChange("emergencyContactRelationship", event.target.value)
            }
          />
        </Field>
      </div>
    </section>
  );
}
