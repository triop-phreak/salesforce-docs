---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac33951a0f9658faa5153aa045f26e7ddb8805fcc0d7f3e9f06a6ff779191cf9
title: Managed Event Budgets (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-managed-event-budgets.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-managed-event-budgets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 737ba444991608a5c9376af44bfd04bb55446646be09f56c415ad587c5f584e6
products:
  - Life Sciences
---

# Managed Event Budgets (POST)

Allocate amounts from eligible budgets to a managed event. Each entry creates one managed event budget record.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.





## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/managed-event-budgets
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/managed-event-budgets
```

## Available Version

69.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|

## Request Body for POST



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

|Name|Type|Description|Required|
|---|---|---|---|
|`budgetAllocations`|[Managed Event Budget Allocation Item Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-managed-event-budget-allocation-item-input.md)[]|The Budgets to allocate to the managed event. Each entry creates one MngEventBudget record.|Required|

## Response Body for POST

[Managed Event Budgets](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-managed-event-budgets.md)
