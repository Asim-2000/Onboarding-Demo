import type {
  IntakeAnswers,
  PayerOption,
  PracticeEnrollment,
  PracticeInfo,
  ProfileForm,
  RequiredTask,
} from "../types/onboarding";

export const stepLabels = [
  "Welcome",
  "Verify",
  "Details",
  "Insurance",
  "Forms",
  "Review",
  "Done",
] as const;

export const fakeOtp = "123456";

export const mockPractice: PracticeInfo = {
  name: "Allia Health",
  clinician: "Dr. Maya Ellis",
  credentials: "PsyD · Clinical Psychologist",
  mode: "Telehealth · California",
  estimateTime: "10–12 min",
  npi: "1255487621",
  ehrProvider: "Particle Health Delta",
};

export const mockPayers: PayerOption[] = [
  {
    id: "AETNA-001",
    name: "Aetna Behavioral Health",
    coverageStatus: "ACTIVE",
    transactionSupport: {
      eligibilityCheck: "SUPPORTED",
      claimSubmission: "ENROLLMENT_REQUIRED",
    },
    benefitSnapshot: {
      copay: "$35 specialist copay",
      deductible: "$750 remaining deductible",
    },
  },
  {
    id: "CIGNA-002",
    name: "Cigna Open Access Plus",
    coverageStatus: "ACTIVE",
    transactionSupport: {
      eligibilityCheck: "SUPPORTED",
      claimSubmission: "SUPPORTED",
    },
    benefitSnapshot: {
      copay: "$20 copay",
      deductible: "$400 remaining deductible",
    },
  },
  {
    id: "UHC-003",
    name: "UnitedHealthcare Choice",
    coverageStatus: "INACTIVE",
    transactionSupport: {
      eligibilityCheck: "SUPPORTED",
      claimSubmission: "ENROLLMENT_REQUIRED",
    },
    benefitSnapshot: {
      copay: "Not available",
      deductible: "Not available",
    },
  },
];

export const mockPracticeEnrollments: PracticeEnrollment[] = [
  { payerId: "AETNA-001", status: "ACTIVE" },
  { payerId: "UHC-003", status: "PENDING" },
];

export const requiredTasks: RequiredTask[] = [
  { id: "consent", label: "Informed consent for treatment", required: true },
  { id: "telehealth", label: "Telehealth consent", required: true },
  {
    id: "privacy",
    label: "Notice of privacy practices acknowledgment",
    required: true,
  },
  {
    id: "financial",
    label: "Financial responsibility agreement",
    required: true,
  },
  {
    id: "intake",
    label: "Practice intake questionnaire",
    required: true,
  },
];

export const initialProfile: ProfileForm = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  phoneNumber: "",
  sexForInsurance: "",
  pronouns: "",
  preferredName: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  emergencyContactRelationship: "",
};

export const initialIntakeAnswers: IntakeAnswers = {
  presentingConcern: "",
  treatmentGoals: "",
};

export function createInitialTaskState(): Record<string, boolean> {
  return requiredTasks.reduce<Record<string, boolean>>((accumulator, task) => {
    accumulator[task.id] = false;
    return accumulator;
  }, {});
}
