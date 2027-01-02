---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c46d1c832a342cb130cb6f7abdec394035e83eff2093b8c414ac3eb4ebe110e2
title: Student Academic Invoice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-academic-invoice.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-invoice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa0c27e5115ed3518cecec1198b26a043f12319141ffa3ebe5619440b392ad4e
products:
  - Education
---

# Student Academic Invoice

An academic invoice for a student.

## JSON Example



```nolang
{
  "academicIntervalId": "ACADEMIC_INTERVAL_ID",
  "academicIntervalName": "example",
  "balanceAmount": 0.0,
  "currencyIsoCode": "USD",
  "documentNumber": "example",
  "dueDate": "2026-11-01",
  "invoiceDate": "2026-11-01",
  "invoiceId": "INVOICE_ID",
  "netAppliedCreditAmount": 0.0,
  "netAppliedPaymentAmount": 0.0,
  "settlementStatus": "Settled",
  "totalAmount": 0.0,
  "totalAmountWithTax": 0.0
}
```

## Properties

| Property Name             | Type   | Description                                                                                                         | Filter Group and Version | Available Version |
| ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `academicIntervalId`      | String | The ID of the academic interval that the invoice belongs to.                                                        | Big, 68.0                | 68.0              |
| `academicIntervalName`    | String | The name of the academic interval that the invoice belongs to.                                                      | Big, 68.0                | 68.0              |
| `balanceAmount`           | Double | The outstanding balance due on the invoice.                                                                         | Big, 68.0                | 68.0              |
| `currencyIsoCode`         | String | The ISO 4217 currency code that applies to the monetary values in this invoice.                                     | Big, 68.0                | 68.0              |
| `documentNumber`          | String | The document number of the invoice.                                                                                 | Big, 68.0                | 68.0              |
| `dueDate`                 | String | The due date of the invoice.                                                                                        | Big, 68.0                | 68.0              |
| `invoiceDate`             | String | The date the invoice was issued.                                                                                    | Big, 68.0                | 68.0              |
| `invoiceId`               | String | The ID of the invoice.                                                                                              | Big, 68.0                | 68.0              |
| `netAppliedCreditAmount`  | Double | The net amount of credits applied to the invoice.                                                                   | Big, 68.0                | 68.0              |
| `netAppliedPaymentAmount` | Double | The net amount of payments applied to the invoice.                                                                  | Big, 68.0                | 68.0              |
| `settlementStatus`        | String | The settlement status of the invoice. Valid values are Settled, Partially Settled, Not Settled, and Not Applicable. | Big, 68.0                | 68.0              |
| `totalAmount`             | Double | The total amount of the invoice.                                                                                    | Big, 68.0                | 68.0              |
| `totalAmountWithTax`      | Double | The total amount of the invoice, including tax.                                                                     | Big, 68.0                | 68.0              |
