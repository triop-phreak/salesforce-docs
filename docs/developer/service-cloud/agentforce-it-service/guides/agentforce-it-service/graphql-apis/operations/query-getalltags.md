---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cc69d13aba624835e4b0b28124dc4e8bba5f726ecd6057ee8f4d0eeffd0f68c
title: Get Configuration Item Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/query-getalltags.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getalltags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2607af99a232c82183761c1defdac31d5aa220631b64c9d289124a6b2f3b0294
products:
  - Agentforce IT Service
---

# Get Configuration Item Tags

Retrieve Returns a paginated list of configuration item (CI) tags. Tags can be of type `KEY_VALUE` (key and value) or`KEY_ONLY` (key only).

## Special Access Rules

To query configuration item tags, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

This example shows a sample request to get configuration item tags.

```nolang
query GetAllConfigurationItemTags {
  getAllConfigurationItemTags(
    input: {
      pageSize: 10
    }
  ) {
    pageSize
    nextPointer
    hasMore
    ciTags {
      type
      key
      keyId
      valueId
      value
    }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`input`|[GetAllTagsInput](#getalltagsinput)|The pagination parameters used to retrieve configuration item (CI) tags.|Required|67.0|

## GetAllTagsInput

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nextPointer`|String|The pagination cursor. Omit this field or set it to `null` to retrieve the first page. To retrieve subsequent pages, specify the `nextPointer` value returned in the previous response.|Optional|67.0|
|`pageSize`|Integer|The number of tags to return per page. Defaults to `10` if not specified. Valid values are `1` through `200`.|Optional|67.0|

## Response

### JSON example

This example is a sample response from the `getAllConfigurationItemTags` query.

```nolang
{
  "data": {
    "getAllTags": {
      "ciTags": [
        {
          "type": "KEY_VALUE",
          "key": "Environment",
          "keyId": 764952,
          "valueId": 859952,
          "value": "Production"
        },
        {
          "type": "KEY_ONLY",
          "key": "Critical",
          "keyId": 764953,
          "valueId": null,
          "value": null
        }
      ],
      "pageSize": 10,
      "nextPointer": "539953",
      "hasMore": true
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`hasMore`|Boolean|Indicates whether more pages of tags are available after this page (`true`) or not (`false`).|67.0|
|`nextPointer`|String|The cursor for retrieving the next page of results. This field is `null` when no additional pages are available.|67.0|
|`pageSize`|Integer|The page size applied to this response.|67.0|

## CnfgItemTags

Configuration item tags returned when requested in the query.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`key`|BigInt|The tag key name.|67.0|
|`keyId`|BigInt|The unique identifier of the tag key.|67.0|
|`type`|String|The tag type: `KEY_VALUE` (key and value) or `KEY_ONLY` (key only).|67.0|
|`value`|String|The tag value. This field is null for KEY_ONLY tags.|67.0|
|`valueId`|String|The unique identifier of the tag value. This field is null for KEY_ONLY tags.|67.0|

