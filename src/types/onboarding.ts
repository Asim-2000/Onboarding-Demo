export type SupportStatus = "SUPPORTED" | "NOT_SUPPORTED" | "ENROLLMENT_REQUIRED";
export type CoverageStatus = "ACTIVE" | "INACTIVE";
export type EnrollmentState = "ACTIVE" | "PENDING" | "MISSING" | "NOT_REQUIRED";
export type PaymentMethod = "insurance" | "self_pay";

export interface PracticeInfo {
  name: string;
  clinician: string;
  credentials: string;
  mode: string;
  estimateTime: string;
  npi: string;
  ehrProvider: string;
}

export interface PayerOption {
  id: string;
  name: string;
  coverageStatus: CoverageStatus;
  transactionSupport: {
    eligibilityCheck: SupportStatus;
    claimSubmission: SupportStatus;
  };
  benefitSnapshot: {
    copay: string;
    deductible: string;
  };
}

export interface PracticeEnrollment {
  payerId: string;
  status: "ACTIVE" | "PENDING";
}

export interface EligibilityResult {
  payerName: string;
  coverageStatus: CoverageStatus;
  eligibilityCheckStatus: SupportStatus;
  claimSubmissionStatus: SupportStatus;
  enrollmentState: EnrollmentState;
  copay: string;
  deductible: string;
  nextAction: string;
  clearToBillInsurance: boolean;
}

export interface RequiredTask {
  id: string;
  label: string;
  required: boolean;
}

export interface ProfileForm {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phoneNumber: string;
  sexForInsurance: string;
  pronouns: string;
  preferredName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  emergencyContactRelationship: string;
}

export interface IntakeAnswers {
  presentingConcern: string;
  treatmentGoals: string;
}
