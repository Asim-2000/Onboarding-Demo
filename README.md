# BH Public Onboarding Frontend

Standalone frontend prototype for Behavioral Health patient onboarding through a
public practice link.

## Scope

- Frontend-only flow (no backend or API calls)
- Rebuilt with reusable React components and Allia design language tokens
- Local mock state for:
  - OTP verification
  - Patient demographics
  - Insurance eligibility and enrollment-aware decisions
  - Consent/intake task completion
  - Final review and completion state

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in terminal.

## Build and lint

```bash
npm run lint
npm run build
```

## Design source imported

The requested reference folder was copied into this repo at:

- `design-reference/frontend-webb`

Key files used:

- `design-reference/frontend-webb/assets/allia-tokens.css`
- `design-reference/frontend-webb/onboarding.css`
- `design-reference/frontend-webb/ob-kit.jsx`
- `design-reference/frontend-webb/flowA.jsx`

## Notes

- OTP is mocked (`123456`) for UI testing.
- Insurance results are simulated from static payer + enrollment fixtures in
  `src/data/mockData.ts`.
- Main UI layout/state is in `src/App.tsx` with step components in
  `src/components/steps`.
- This is intentionally isolated so API integration can be added later without
  changing the UX scaffolding.
# Onboarding-Demo
