import { describe, expect, it } from "vitest";
import { validateLoanApplication } from "@/lib/loan-application";

const validApplication = {
  fullName: "Alex Taylor",
  email: "alex@example.com",
  phone: "+61 400 000 000",
  country: "AU",
  loanType: "home",
  loanAmount: "450000",
  annualIncome: "85000",
  employmentStatus: "employed",
  monthlyExpenses: "3200",
  monthlyDebtRepayments: "600",
  consent: "true",
};

describe("validateLoanApplication", () => {
  it("normalizes valid amounts and trims contact details", () => {
    const result = validateLoanApplication({ ...validApplication, fullName: " Alex Taylor " });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe("Alex Taylor");
      expect(result.data.loanAmount).toBe(450000);
      expect(result.data.country).toBe("AU");
    }
  });

  it("rejects unsupported countries, malformed contact information, and missing consent", () => {
    const result = validateLoanApplication({
      ...validApplication,
      country: "US",
      email: "not-an-email",
      phone: "abc",
      consent: "false",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toHaveProperty("country");
      expect(result.errors).toHaveProperty("email");
      expect(result.errors).toHaveProperty("phone");
      expect(result.errors).toHaveProperty("consent");
    }
  });

  it("rejects non-object bodies and out-of-range amounts", () => {
    expect(validateLoanApplication(null).success).toBe(false);

    const result = validateLoanApplication({ ...validApplication, loanAmount: "10000001" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors).toHaveProperty("loanAmount");
    }

    const invalidType = validateLoanApplication({ ...validApplication, annualIncome: false });
    expect(invalidType.success).toBe(false);
    if (!invalidType.success) {
      expect(invalidType.errors).toHaveProperty("annualIncome");
    }
  });
});
