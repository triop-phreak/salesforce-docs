---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a82aa014c18dce6cdb932ac34aeeb64a4a0423de9828ea1fb1e1da96d24b8ef
title: Get Configuration Item Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/query-getalltags-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getalltags-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43b7f23aebdd0785f30b7ea742cd8203e503c549eb78667f3ce8e398f77ba6b8
products:
  - Agentforce IT Service
---

# Get Configuration Item Tags

Retrieve Returns a paginated list of configuration item (CI) tags. Tags are of type `KEY_VALUE` (key and value) or` KEY_ONLY` (key only).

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
    cnfgItemTags {
      type
      key
      keyId
      valueId
      value
    }
    pageSize
    nextPageCursor
    hasMoreTags
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`input`|[GetAllConfigurationItemTagsInput](#getalltagsinput)|The pagination parameters used to retrieve configuration item (CI) tags.|Required|67.0|

## GetAllTagsInput

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nextPageCursor`|String|The pagination cursor. Omit this field or set it to `null` to retrieve the first page. To retrieve subsequent pages, specify the `nextPointer` value returned in the previous response.|Optional|67.0|
|`pageSize`|Integer|The number of tags to return per page. Defaults to `10` if not specified. Valid values are `1` through `200`.|Optional|67.0|

## Response

### JSON example

This example is a sample response from the `getAllConfigurationItemTags` query.

```nolang
{
  "data": {
    "getAllConfigurationItemTags": {
      "cnfgItemTags": [
        {
          "type": "KEY_VALUE",
          "key": "Environment",
          "keyId": 764952,
          "value": "Production",
          "valueId": 859952
        },
        {
          "type": "KEY_ONLY",
          "key": "Critical",
          "keyId": 764953,
          "value": null,
          "valueId": null
        }
      ],
      "pageSize": 10,
      "nextPageCursor": "539953",
      "hasMoreTags": true
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`hasMoreTags`|Boolean|Indicates whether more tags are available (`true`) or not (`false`).|67.0|
|`nextPageCursor`|String|The cursor for retrieving the next page of results. This field is `null` when no additional pages are available.|67.0|
|`pageSize`|Integer|The number of tags per page.|67.0|
|`totalTags`|Integer|The total number of tags.|67.0|

## CnfgItemTags

Configuration item tags returned when requested in the query.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`key`|BigInteger|The tag key name.|67.0|
|`keyId`|BigInteger|The unique identifier of the tag key.|67.0|
|`type`|String|The tag type: `KEY_VALUE` (key and value) or `KEY_ONLY` (key only).|67.0|
|`value`|String|The tag value. This field is null for `KEY_ONLY` tags.|67.0|
|`valueId`|String|The unique identifier of the tag value. This field is null for `KEY_ONLY` tags.|67.0|

