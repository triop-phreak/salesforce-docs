---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0992a3e7df4f2292b2078665cfc26c1fb6700f80a5fe53b4ebf4048730edecf
title: Eligible Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-eligible-budget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-eligible-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9546f070ee688f1cd418d8410dde205a700180d62fc79488a1097f734085c04
products:
  - Life Sciences
---

# Eligible Budget

A budget eligible for a managed event, with its available amount.

## JSON example



```json
{
  "id": "0oG000000000001AAA",
  "name": "FY27 East Cardiology",
  "description": "Cardiology speaker programs, East region",
  "periodEndDate": "2026-12-31",
  "status": "Active",
  "amount": 10000.0,
  "utilizedAmount": 2500.0,
  "availableAmount": 7500.0,
  "currencyIsoCode": "USD",
  "fields": {
    "Type": "Speaker Program"
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`amount`|Double|The total amount of the budget (Budget.Amount); null when not set.|Big, 69.0|69.0|
|`availableAmount`|Double|The amount still available on the budget (Budget.Amount - Budget.UtilizedAmount, null treated as 0).|Big, 69.0|69.0|
|`currencyIsoCode`|String|The ISO code of the currency amount, utilizedAmount, availableAmount and the budget's other currency fields are in: Budget.CurrencyIsoCode in a multi-currency org, otherwise the org's currency. Returned on each budget only; it has no entry in fieldDefinitions.|Big, 69.0|69.0|
|`description`|String|The budget description (Budget.Description); null when not set.|Big, 69.0|69.0|
|`fields`|Map|Values of the BudgetDisplayAndFilterFieldSet members, keyed by field API name as listed in fieldDefinitions; excludes the fixed fields above. A member with no value is present with a null value. Empty when no field set is configured or the context user can't read any of its members.|Big, 69.0|69.0|
|`id`|String|The budget record id (Budget.Id).|Big, 69.0|69.0|
|`name`|String|The budget name (Budget.Name).|Big, 69.0|69.0|
|`periodEndDate`|Date|The end of the date range for which the budget applies (Budget.PeriodEndDate); null when not set.|Big, 69.0|69.0|
|`status`|String|The budget status (Budget.Status).|Big, 69.0|69.0|
|`utilizedAmount`|Double|The amount of the budget already used (Budget.UtilizedAmount); null when not set.|Big, 69.0|69.0|
