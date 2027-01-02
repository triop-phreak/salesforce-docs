---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17a2c26ac8c69711601c9b8d1807c88a9c16d4d2bd3727fb0726492fe4361329
title: Actionable List Definition Update
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definition-update.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19eeb9b091b1c74ec7e2d6093b3dae6bcdea8c8e8673df46ed0515a4ce9377e
products:
  - Financial Services
---

# Actionable List Definition Update

The response representation returned after updating an actionable list definition.

## JSON Example


```nolang
{
  "id": "a0L5g000000LIST1",
  "isSuccess": true,
  "errorMessage": null
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`id`|String|ID of the actionable list definition that’s updated.|
|`isSuccess`|Boolean|Indicates whether the operation completed successfully (`true`) or not (`false`).|
|`errorMessage`|String|Error message returned when the operation fails. This field is populated only if `isSuccess` is `false`.|

