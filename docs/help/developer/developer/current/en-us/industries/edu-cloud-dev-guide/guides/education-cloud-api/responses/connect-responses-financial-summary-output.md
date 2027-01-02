---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c07a0b8a10b8a5885d687c23102b99ece504770cd0348f8514a83384b9211e6
title: Student Financial Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-financial-summary-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-financial-summary-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5fbaaa40fa961909c2c0a23f96f4706483d671a4825871077531077adf8737e
products:
  - Education
---

# Student Financial Summary

Financial summary for a student for an academic interval.

## JSON Example



```nolang
{
  "academicIntervalId": "ACADEMIC_INTERVAL_ID",
  "academicIntervalName": "example",
  "activeRestrictionCount": 0,
  "hasActivity": true,
  "nextPaymentDueDate": "2026-11-01",
  "primaryCurrency": "USD",
  "summariesByCurrency": [
    {
      "appliedPaymentAmount": 0.0,
      "balanceDueAmount": 0.0,
      "creditAdjustmentAmount": 0.0,
      "creditBalanceAmount": 0.0,
      "currencyIsoCode": "USD",
      "refundBalanceAmount": 0.0,
      "totalChargeAmount": 0.0
    }
  ]
}
```

## Properties

| Property Name            | Type                                                                                                 | Description                                                                                                                                                             | Filter Group and Version | Available Version |
| ------------------------ | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `academicIntervalId`     | String                                                                                               | The ID of the academic interval that the summary covers.                                                                                                                | Big, 68.0                | 68.0              |
| `academicIntervalName`   | String                                                                                               | The name of the academic interval that the summary covers.                                                                                                              | Big, 68.0                | 68.0              |
| `activeRestrictionCount` | Integer                                                                                              | The number of active financial restrictions (holds) on the student’s account. Currently returns `0` because of a known issue, which will be fixed in an upcoming patch. | Big, 68.0                | 68.0              |
| `hasActivity`            | Boolean                                                                                              | Indicates whether the student has any financial activity for the selected academic interval.                                                                            | Big, 68.0                | 68.0              |
| `nextPaymentDueDate`     | String                                                                                               | The earliest upcoming payment due date across the student's unpaid invoices.                                                                                            | Big, 68.0                | 68.0              |
| `primaryCurrency`        | String                                                                                               | The org's default/corporate currency (ISO 4217).                                                                                                                        | Big, 68.0                | 68.0              |
| `summariesByCurrency`    | [Student Financial Summary by Currency](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-financial-summary-by-currency-output.md)[] | The financial summary amounts, grouped by currency.                                                                                                                     | Big, 68.0                | 68.0              |
