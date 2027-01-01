export type LoanApplicationInput = {
  fullName: string;
  email: string;
  phone: string;
  country: "AU" | "NZ";
  loanType: "home" | "personal";
  loanAmount: number;
  annualIncome: number;
  employmentStatus: "employed" | "self-employed" | "contractor" | "other";
  monthlyExpenses: number;
  monthlyDebtRepayments: number;
};

type ValidationResult =
  | { success: true; data: LoanApplicationInput }
  | { success: false; errors: Record<string, string> };

const employmentStatuses = ["employed", "self-employed", "contractor", "other"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]{8,20}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateLoanApplication(value: unknown): ValidationResult {
  if (!isRecord(value)) {
    return { success: false, errors: { form: "Enquiry details must be an object." } };
  }

  const errors: Record<string, string> = {};
  const fullName = typeof value.fullName === "string" ? value.fullName.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim() : "";
  const phone = typeof value.phone === "string" ? value.phone.trim() : "";
  const country = value.country;
  const loanType = value.loanType;
  const employmentStatus = value.employmentStatus;

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Enter a name between 2 and 100 characters.";
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!phonePattern.test(phone)) {
    errors.phone = "Enter a valid contact number.";
  }
  if (country !== "AU" && country !== "NZ") {
    errors.country = "Choose Australia or New Zealand.";
  }
  if (loanType !== "home" && loanType !== "personal") {
    errors.loanType = "Choose a home or personal loan.";
  }
  if (!employmentStatuses.includes(String(employmentStatus))) {
    errors.employmentStatus = "Choose an employment situation.";
  }
  if (value.consent !== "true" && value.consent !== true) {
    errors.consent = "Consent is required before submitting an enquiry.";
  }

  const loanAmount = parseAmount(value.loanAmount, "loanAmount", 1_000, 10_000_000, errors);
  const annualIncome = parseAmount(value.annualIncome, "annualIncome", 0, 100_000_000, errors);
  const monthlyExpenses = parseAmount(value.monthlyExpenses, "monthlyExpenses", 0, 10_000_000, errors);
  const monthlyDebtRepayments = parseAmount(
    value.monthlyDebtRepayments,
    "monthlyDebtRepayments",
    0,
    10_000_000,
    errors,
  );

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      fullName,
      email,
      phone,
      country: country as "AU" | "NZ",
      loanType: loanType as "home" | "personal",
      loanAmount,
      annualIncome,
      employmentStatus: employmentStatus as LoanApplicationInput["employmentStatus"],
      monthlyExpenses,
      monthlyDebtRepayments,
    },
  };
}

function parseAmount(
  value: unknown,
  field: string,
  minimum: number,
  maximum: number,
  errors: Record<string, string>,
) {
  const amount = typeof value === "number"
    ? value
    : typeof value === "string" && value.trim() !== ""
      ? Number(value)
      : Number.NaN;
  if (value === "" || value === null || value === undefined || !Number.isFinite(amount) ||
      amount < minimum || amount > maximum) {
    errors[field] = "Enter an amount within the allowed range.";
  }
  return amount;
}
