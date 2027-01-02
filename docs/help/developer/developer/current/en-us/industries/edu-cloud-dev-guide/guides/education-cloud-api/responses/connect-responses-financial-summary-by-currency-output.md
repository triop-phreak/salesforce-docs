---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d55488e3274fdc9cce525102afddb491e6d19b44c3119432089bbf1d0140377
title: Student Financial Summary by Currency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-financial-summary-by-currency-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-financial-summary-by-currency-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43451098fb31010c27f20f57c4057be30df53ca0d029162f1f169cdadb0ede84
products:
  - Education
---

# Student Financial Summary by Currency

Financial summary amounts for a student, grouped by currency.

## JSON Example



```nolang
{
  "appliedPaymentAmount": 0.0,
  "balanceDueAmount": 0.0,
  "creditAdjustmentAmount": 0.0,
  "creditBalanceAmount": 0.0,
  "currencyIsoCode": "USD",
  "refundBalanceAmount": 0.0,
  "totalChargeAmount": 0.0
}
```

## Properties

| Property Name            | Type   | Description                                                                                                  | Filter Group and Version | Available Version |
| ------------------------ | ------ | ------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `appliedPaymentAmount`   | Double | The total amount of payments applied to the student's charges for the selected academic interval.            | Big, 68.0                | 68.0              |
| `balanceDueAmount`       | Double | The outstanding balance due for the selected academic interval.                                              | Big, 68.0                | 68.0              |
| `creditAdjustmentAmount` | Double | The total amount of credit adjustments applied to the student's invoices for the selected academic interval. | Big, 68.0                | 68.0              |
| `creditBalanceAmount`    | Double | The available credit balance on the student's billing account.                                               | Big, 68.0                | 68.0              |
| `currencyIsoCode`        | String | The ISO 4217 currency code that applies to the monetary values in this summary.                              | Big, 68.0                | 68.0              |
| `refundBalanceAmount`    | Double | The available refund balance on the student's billing account.                                               | Big, 68.0                | 68.0              |
| `totalChargeAmount`      | Double | The total amount charged on the student’s invoices for the selected academic interval.                       | Big, 68.0                | 68.0              |
