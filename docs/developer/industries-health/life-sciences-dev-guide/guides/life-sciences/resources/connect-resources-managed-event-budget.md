---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91c3ebb1f59866d5f7e48496f28399b3c17d1cea55082a5627557273fc2ab4e3
title: Managed Event Budget (DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-managed-event-budget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-managed-event-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc47a1b3d60d8cd515b9bf051ea6b6b2ec1dab67cfd7dce7b9dc57691a75e8a9
products:
  - Life Sciences
---

# Managed Event Budget (DELETE)

Delete one managed event budget record for a managed event. A successful request returns no response body.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.



## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/managed-event-budgets/${mngEventBudgetId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/managed-event-budgets/1Q7000000000001AAA
```

## Available Version

69.0

## HTTP Methods

DELETE

## Path Parameters for DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|
|`mngEventBudgetId`|String|The ID of the managed event budget to delete. The ID starts with 1Q7.|Required|69.0|

## Response Body for DELETE


