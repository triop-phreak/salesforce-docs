---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ba3f943ecf3daf01e1355b9b0f6dc1cfe5c850b16988eaa41e3d73b27a7a0e7
title: Expense Funding Source Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-expense-funding-source-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-expense-funding-source-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 682ea85fd249eab03bb14aae28a42971486e3aa0c4602f43feebbd36b11c228a
products:
  - Life Sciences
---

# Expense Funding Source Input

A managed event budget to fund an expense from, and the amount to fund from it.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}



## JSON example



```json
{
  "mngEventBudgetId": "1Q7000000000001AAA",
  "amount": 1500.0
}
```

## Properties

|Property Name|Type|Description|Required|Available Version|
|---|---|---|---|---|
|`amount`|Double|Amount to fund the expense from the funding source. Saved as the Amount of the funding-source record.|Required|69.0|
|`mngEventBudgetId`|String|Id of the MngEventBudget (key prefix 1Q7) to fund the expense from. The funding source for this API is always a managed event budget. This value, together with the path's expenseId, is the upsert key: if a funding-source record already exists for the pair its Amount is updated, otherwise a new record is created. A request-body property can't declare a pattern, so the resource validates the key prefix and rejects an Id of any other type.|Required|69.0|
