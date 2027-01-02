---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bee3c890f8551bd51f2c7522da509155db1c867632fe3f4a1b13ce8b9367822
title: Expense Funding Source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-expense-funding-source.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-funding-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c870e3641f37a38b4f2c8c562b3929a357ac52490dccd79dc9bd7db252c76e4c
products:
  - Life Sciences
---

# Expense Funding Source

A funding-source record. The same shape serves both ExpenseFundingSource and EstmtExpenseFundingSource; the parent is the single expenseId field, whose key prefix says which entity it is (1V4 Expense, 1w3 EstimatedExpense).

## JSON example



```json
{
  "id": "1p9000000000001AAA",
  "name": "EFS-0001",
  "expenseId": "1V4000000000001AAA",
  "mngEventBudgetId": "1Q7000000000001AAA",
  "fundingSourceId": "1Q7000000000001AAA",
  "amount": 1500.0,
  "currencyIsoCode": "USD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`amount`|Double|Amount funded from the funding source for the expense.|Big, 69.0|69.0|
|`budgetId`|String|FundingSource when it is a Budget (key prefix 0oG). Null when the funding source is a MngEventBudget.|Big, 69.0|69.0|
|`createdById`|String|CreatedById.|Big, 69.0|69.0|
|`createdDate`|Date|CreatedDate.|Big, 69.0|69.0|
|`currencyIsoCode`|String|CurrencyIsoCode. Populated only in multi-currency orgs.|Big, 69.0|69.0|
|`expenseId`|String|The parent funded by this record. An Expense (key prefix 1V4) for an ExpenseFundingSource, or an EstimatedExpense (key prefix 1w3) for an EstmtExpenseFundingSource. The key prefix says which.|Big, 69.0|69.0|
|`fundingSourceId`|String|FundingSource. The Budget (0oG) or MngEventBudget (1Q7) the expense is funded from.|Big, 69.0|69.0|
|`id`|String|Id of the funding-source record. ExpenseFundingSource (1p9) or EstmtExpenseFundingSource (1p8).|Big, 69.0|69.0|
|`lastModifiedById`|String|LastModifiedById.|Big, 69.0|69.0|
|`lastModifiedDate`|Date|LastModifiedDate.|Big, 69.0|69.0|
|`mngEventBudgetId`|String|FundingSource when it is a MngEventBudget (key prefix 1Q7). Null when the funding source is a Budget.|Big, 69.0|69.0|
|`name`|String|Name of the funding-source record (auto-number, EFS- or EEFS-).|Big, 69.0|69.0|
|`ownerId`|String|OwnerId.|Big, 69.0|69.0|
|`sourceSystem`|String|SourceSystem. The name of the external system that generated the record.|Big, 69.0|69.0|
|`sourceSystemIdentifier`|String|SourceSystemIdentifier. The Id of the record in the external system.|Big, 69.0|69.0|
