---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c735da40669cb02aad73ce7030a31aaf0e4eea48d2000f2302a1fcb60ffd4fda
title: Get Components for Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/query-getcomponentsbyciid.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getcomponentsbyciid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b84e7d3b5aacdce3a21c4d65da7e4f0fab4b5cd7abcda1c2e58789b2d3132940
products:
  - Agentforce IT Service
---

# Get Components for Configuration Item

Retrieve child components of a specific type for a configuration item by its unique identifier.

## Special Access Rules

To query components for a configuration item, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

```nolang
query GetComponentsByCIId {
   getComponentsByCIId(
       ciId: 6460949
       createdOn: "1775194238352"
       componentCiType: "SD_NeAd"
       lastModifiedOn: "1764831587989"
       pageNumber: null
       pageSize: null
   ) {
       ciId
       records {
           id
           SD_AsNa
           SD_AsId
           SD_CiOwGr
       }
   }
}

```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`ciId`|Integer|The unique integer identifier of the parent configuration item whose child components you want to retrieve.|Required|66.0|
|`componentCiType`|String|The developer name of the configuration item type definition for the component type to return.|Required|66.0|
|`createdOn`|String|The date and time the record was created.|Optional|68.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|Optional|68.0|
|`pageNumber`|Integer|The page number of the results to return. Use with `pageSize` for pagination.|Required|66.0|
|`pageSize`|Integer|The maximum number of component configuration item records to return per page.|Required|66.0|

## Response

### JSON example

```nolang
{
   "data": {
       "getComponentsByCIId": {
           "ciId": "6460949",
           "createdOn": "1775194238352",
           "lastModifiedOn": "1764831587989",
           "records": [
               {
                   "id": 6899801,
                   "SD_AsNa": "New Component",
                   "SD_AsId": "AST6899801",
                   "SD_CiOwGr": null
               },
               {
                   "id": 6460950,
                   "SD_AsNa": "eni-0a13f4fe4dede3844",
                   "SD_AsId": "AST6460950",
                   "SD_CiOwGr": null
               }
           ]
       }
   }
}

```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`ciId`|Integer|The unique integer identifier of the parent configuration item that was queried.|66.0|
|`records`|[CIComponent](#cicomponent)|An array of component configuration item objects for the current page.|66.0|

## CIComponent

### JSON example

Each element in the `records` array is a component configuration item object. You can request the `id` field and any configuration item attributes by their developer name in the query.

```nolang
{
  "id": 6899801,
  "SD_AsNa": "New Component",
  "SD_AsId": "AST6899801",
  "SD_CiOwGr": null
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique integer identifier of the component configuration item.|66.0|
|Attributes (by developer name)|String|Configuration item attribute you request in the `records` is returned with its developer name.|66.0|

**note:** You can request any available configuration item attribute in the `records` selection by using its developer name (for example, `SD_AsNa`, `SD_OpSy`). The response includes only the fields you request. To learn more, see [CI Types and Attributes](https://developer.salesforce.com/docs/service/agentforce-it-service/graphql-api-agentic-it-service-canonical.md#ci-types-and-attributes).

