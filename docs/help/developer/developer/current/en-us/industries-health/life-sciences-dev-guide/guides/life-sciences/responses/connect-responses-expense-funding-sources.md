---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae5c3caa52924e09f09d3c66c85c20fe42d6d4b7236727ade8a555dff08f975e
title: Expense Funding Sources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-expense-funding-sources.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-funding-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a55c09203a2303f38244b3078725f196d6f33b0ed95e7af99a6d6c1bf4d4f9
products:
  - Life Sciences
---

# Expense Funding Sources

Funding-source records created or updated for an expense.

## JSON example



```json
{
  "expenseFundingSources": [
    {
      "id": "1p9000000000001AAA",
      "expenseId": "1V4000000000001AAA",
      "mngEventBudgetId": "1Q7000000000001AAA",
      "amount": 1500.0
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`expenseFundingSources`|[Expense Funding Source](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-expense-funding-source.md)[]|The created or updated funding-source records, one per entry in the request's fundingSources list, in no particular order. Match a record to its entry by mngEventBudgetId.|Big, 69.0|69.0|
