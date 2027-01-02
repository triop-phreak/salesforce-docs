---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aac5a8d618a149e701ec00b40305c7b3761ba6205b2aff8579745eacec4e0210
title: Managed Event Budget Allocation Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-managed-event-budget-allocation-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-managed-event-budget-allocation-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 919d2c5a514540467b07e1c57a8b59be59425d4958d2bbcc2c9cfb09fc37778e
products:
  - Life Sciences
---

# Managed Event Budget Allocation Item Input

A Budget and the amount to reserve from it for the managed event.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}



## JSON example



```json
{
  "budgetId": "0oG000000000001AAA",
  "allocationAmount": 10000.0
}
```

## Properties

|Property Name|Type|Description|Required|Available Version|
|---|---|---|---|---|
|`allocationAmount`|Double|Amount to reserve from the Budget for the managed event. Saved as the AllocatedAmount of the created MngEventBudget record.|Required|69.0|
|`budgetId`|String|Id of the Budget (key prefix 0oG) to allocate from.|Required|69.0|
