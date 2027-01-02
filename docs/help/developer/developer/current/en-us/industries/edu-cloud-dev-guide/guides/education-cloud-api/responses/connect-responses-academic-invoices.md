---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdd671e0741ef05cac12c2ba14b3b2e9fd3cbe3b1b63f8355af7fbfc900f710f
title: Student Academic Invoices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-academic-invoices.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-invoices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0952406c15448edc8deb31968c41280c1250f80d01a3e06529c2e248cb50cb2e
products:
  - Education
---

# Student Academic Invoices

Academic invoices for a student, optionally filtered by settlement status.

## JSON Example



```nolang
{
  "invoices": [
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
  ],
  "primaryCurrency": "USD",
  "totalInvoiceCount": 1
}
```

## Properties

| Property Name       | Type                                                                | Description                                               | Filter Group and Version | Available Version |
| ------------------- | ------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------ | ----------------- |
| `invoices`          | [Student Academic Invoice](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-academic-invoice.md)[] | The student's invoices, sorted by due date.               | Big, 68.0                | 68.0              |
| `primaryCurrency`   | String                                                              | The org's default corporate currency as an ISO 4217 code. | Big, 68.0                | 68.0              |
| `totalInvoiceCount` | Integer                                                             | The number of invoices returned in the response.          | Big, 68.0                | 68.0              |
