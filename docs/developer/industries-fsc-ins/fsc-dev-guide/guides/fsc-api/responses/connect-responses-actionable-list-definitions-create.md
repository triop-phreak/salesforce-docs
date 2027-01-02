---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b409f176dad74dda785c9a4eef985534a6910c14742cf9b06cd87fb32bed7565
title: Actionable List Definitions Create
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definitions-create.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aabe177091a718c2101f5a9bd9d1d4fa7378785f8cff46d50b5431f78139431
products:
  - Financial Services
---

# Actionable List Definitions Create

The response representation of the actionable list definition that’s created.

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
|`id`|String|ID of the actionable list definition that’s created.|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|
|`errorMessage`|String|Error message when the operation fails. This field is populated only if `isSuccess` is `false`.|

