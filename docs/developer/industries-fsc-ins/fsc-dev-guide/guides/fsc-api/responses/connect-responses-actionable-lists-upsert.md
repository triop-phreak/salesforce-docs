---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7da7c1b1a6ec7684616760f31392d4c0041b68f32b6d6f7c32597eb419eb7f77
title: Actionable Lists Upsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-lists-upsert.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-lists-upsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfa1995559099603b2835c00aa7bbc8406ce19fdf006873787091c52cab4349b
products:
  - Financial Services
---

# Actionable Lists Upsert

The response representation of the actionable list that’s created or updated.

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
|`id`|String|ID of the actionable list that’s created or updated.|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|
|`errorMessage`|String|Error message when the operation fails. This field is populated only if `isSuccess` is `false`.|

