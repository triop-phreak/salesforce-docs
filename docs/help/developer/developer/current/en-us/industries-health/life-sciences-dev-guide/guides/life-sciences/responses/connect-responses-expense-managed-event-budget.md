---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39daa4dff8375d1f0bdcfd5f1c1206b0ecee8058930fa6d9ed94b98ab473d8e4
title: Expense Managed Event Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-expense-managed-event-budget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-managed-event-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32fc24e998fb9cc98c4e8cd049e7cc822d6ec13a4a8422f00043b3da48c783d6
products:
  - Life Sciences
---

# Expense Managed Event Budget

A MngEventBudget record, with its amounts converted to the currency of the expense, and the expense's funding from it.

## JSON example



```json
{
  "id": "1Q7000000000001AAA",
  "name": "MEB-0001",
  "budgetId": "0oG000000000001AAA",
  "budgetName": "FY27 East Cardiology",
  "allocatedAmount": 10000.0,
  "currencyIsoCode": "USD",
  "decimalPlaces": 2,
  "fundingSourceId": "1p9000000000001AAA",
  "fundingSourceAmount": 1500.0,
  "fundingSourceCurrencyIsoCode": "USD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`allocatedAmount`|Double|The amount allocated from the budget to the managed event (AllocatedAmount), in the currency of the expense. Null if it can't be converted.|Big, 69.0|69.0|
|`budgetId`|String|Id of the Budget that the MngEventBudget record allocates from (MngEventBudget.BudgetId).|Big, 69.0|69.0|
|`budgetName`|String|Name of the Budget that the MngEventBudget record allocates from (MngEventBudget.Budget.Name). Null when the user can't read the Budget record.|Big, 69.0|69.0|
|`currencyIsoCode`|String|The ISO code of the currency of the amounts, the currency of the expense. In an org without multiple currencies, it's the org's default currency and the amounts aren't converted. The same as the top-level currencyIsoCode, so null only if the expense has no currency.|Big, 69.0|69.0|
|`decimalPlaces`|Integer|The number of decimal places of the currency of the amounts (CurrencyType.DecimalPlaces), for example 0 for JPY or 3 for KWD. Defaults to 2 if the currency has no CurrencyType record. The same as the top-level decimalPlaces.|Big, 69.0|69.0|
|`fundingSourceAmount`|Double|The amount of the funding source record (Amount), not converted: in the currency of fundingSourceCurrencyIsoCode. Null when fundingSourceId is null.|Big, 69.0|69.0|
|`fundingSourceCurrencyIsoCode`|String|The ISO code of the currency of the funding source record (CurrencyIsoCode). Usually the currency of the expense, but it can differ from currencyIsoCode if the expense's currency was changed after the funding source record was saved. In an org without multiple currencies, it's the org's default currency. Null when fundingSourceId is null.|Big, 69.0|69.0|
|`fundingSourceId`|String|Id of the expense's funding source record whose MngEventBudget is this record: an ExpenseFundingSource record for an Expense, or an EstmtExpenseFundingSource record for an EstimatedExpense. Null when the expense isn't funded from this record, or the user can't read the funding source records.|Big, 69.0|69.0|
|`id`|String|Id of the MngEventBudget record (key prefix 1Q7).|Big, 69.0|69.0|
|`name`|String|Name of the MngEventBudget record.|Big, 69.0|69.0|
|`releasedUnutilizedAmount`|Double|The unused amount of the record that's released back to the budget when the managed event closes (ReleasedUnutilizedAmount), in the currency of the expense. Null if the managed event isn't closed, or if it can't be converted.|Big, 69.0|69.0|
|`totalActualExpenseAmount`|Double|The total amount of actual expenses funded by the record (TotalActualExpenseAmount), in the currency of the expense. Null if it can't be converted.|Big, 69.0|69.0|
|`totalEstimatedExpenseAmount`|Double|The total amount of estimated expenses funded by the record (TotalEstimatedExpenseAmount), in the currency of the expense. Null if it can't be converted.|Big, 69.0|69.0|
