import "server-only";
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import type { LoanApplicationInput } from "@/lib/loan-application";

let database: Database.Database | undefined;

function getDatabase() {
  if (!database) {
    const dataDirectory = join(process.cwd(), "data");
    mkdirSync(dataDirectory, { recursive: true });
    database = new Database(join(dataDirectory, "lending.db"));
    database.pragma("journal_mode = WAL");
    database.exec(`
      CREATE TABLE IF NOT EXISTS loan_applications (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        country TEXT NOT NULL CHECK (country IN ('AU', 'NZ')),
        loan_type TEXT NOT NULL CHECK (loan_type IN ('home', 'personal')),
        loan_amount REAL NOT NULL,
        annual_income REAL NOT NULL,
        employment_status TEXT NOT NULL,
        monthly_expenses REAL NOT NULL,
        monthly_debt_repayments REAL NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
  }
  return database;
}

export function createLoanApplication(application: LoanApplicationInput) {
  const reference = `HL-${crypto.randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
  getDatabase().prepare(`
    INSERT INTO loan_applications (
      id, full_name, email, phone, country, loan_type, loan_amount,
      annual_income, employment_status, monthly_expenses, monthly_debt_repayments
    ) VALUES (
      @id, @fullName, @email, @phone, @country, @loanType, @loanAmount,
      @annualIncome, @employmentStatus, @monthlyExpenses, @monthlyDebtRepayments
    )
  `).run({ id: reference, ...application });
  return reference;
}
