---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a047d73a90cfcf306d2569ac920b4799d9d9e9c83d828efd0dbe6f19799cdfd7
title: Expense Funding Sources Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-expense-funding-sources-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-expense-funding-sources-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9d4c3653f7979562eb32b25a626fc1473f561e1177f8bc795f65f42658d070
products:
  - Life Sciences
---

# Expense Funding Sources Input

Funding sources to save for an expense, with the amount to fund from each.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}



## JSON example



```json
{
  "fundingSources": [
    {
      "mngEventBudgetId": "1Q7000000000001AAA",
      "amount": 1500.0
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required|Available Version|
|---|---|---|---|---|
|`fundingSources`|[Expense Funding Source Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-expense-funding-source-input.md)[]|The funding sources to save for the expense. Each entry is upserted by its (expenseId, mngEventBudgetId) pair: an existing record for the pair is updated, otherwise one is created. At most 200 entries per request; each entry locks its managed event budget and writes one row in a single transaction.|Required|69.0|
