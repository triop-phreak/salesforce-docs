---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba61534bb47e46988dd323938fd0e80971039c35681d70fe3f076d998f8db3b1
title: Expense Managed Event Budget Funding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-expense-managed-event-budget-funding.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-managed-event-budget-funding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecc7291f4fa5fd216bd091575a3dc05c5b42cb36ae30525769646da2c0119c3f
products:
  - Life Sciences
---

# Expense Managed Event Budget Funding

The managed event budgets of a managed event, with their amounts in the currency of an expense, and the expense's funding from each of them.

## JSON example



```json
{
  "currencyIsoCode": "USD",
  "decimalPlaces": 2,
  "managedEventBudgets": [
    {
      "id": "1Q7000000000001AAA",
      "name": "MEB-0001",
      "budgetName": "FY27 East Cardiology",
      "allocatedAmount": 10000.0,
      "currencyIsoCode": "USD",
      "fundingSourceAmount": 1500.0
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`currencyIsoCode`|String|The ISO code of the currency of the expense, the currency of the amounts. In an org without multiple currencies, it's the org's default currency. Null only if the expense has no currency. Returned even when the managed event has no MngEventBudget records.|Big, 69.0|69.0|
|`decimalPlaces`|Integer|The number of decimal places of the currency of the expense (CurrencyType.DecimalPlaces), for example 0 for JPY or 3 for KWD. Defaults to 2 if the currency has no CurrencyType record. Returned even when the managed event has no MngEventBudget records.|Big, 69.0|69.0|
|`managedEventBudgets`|[Expense Managed Event Budget](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-managed-event-budget.md)[]|The MngEventBudget records of the managed event, sorted by name. Empty when the managed event has none.|Big, 69.0|69.0|
