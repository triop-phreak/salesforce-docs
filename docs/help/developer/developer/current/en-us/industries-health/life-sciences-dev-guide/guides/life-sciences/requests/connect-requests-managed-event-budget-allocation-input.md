---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd93fb32bb050b53568172e979f391c626b5bc4fc96bab67b264f69a6e7ee135
title: Managed Event Budget Allocation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-managed-event-budget-allocation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-managed-event-budget-allocation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b149036730852d56b82e8200e88d5f5c7f28c5042d9ceea795c3bda4a2ef842
products:
  - Life Sciences
---

# Managed Event Budget Allocation Input

Budgets to allocate to a managed event, with the amount to reserve from each Budget.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}



## JSON example



```json
{
  "budgetAllocations": [
    {
      "budgetId": "0oG000000000001AAA",
      "allocationAmount": 10000.0
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Required|Available Version|
|---|---|---|---|---|
|`budgetAllocations`|[Managed Event Budget Allocation Item Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-managed-event-budget-allocation-item-input.md)[]|The Budgets to allocate to the managed event. Each entry creates one MngEventBudget record.|Required|69.0|
