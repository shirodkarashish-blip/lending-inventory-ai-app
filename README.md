# Harbour Lending Enquiry

A Next.js and TypeScript customer help screen for personal and home loan enquiries in Australia and New Zealand. The form collects contact details, loan preferences, and a basic financial snapshot, then records an enquiry in a local SQLite database.

## Run locally

```bash
npm install
npm run dev
```

The SQLite database is created at `data/lending.db` the first time an enquiry is submitted. The database directory is excluded from version control.

## Checks

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

This is an enquiry intake prototype, not a credit assessment, financial advice, loan offer, or approval. A production deployment must add an approved privacy notice, access controls, retention and deletion procedures, secure hosting, and any required licensing and regulatory review for its operating jurisdiction.