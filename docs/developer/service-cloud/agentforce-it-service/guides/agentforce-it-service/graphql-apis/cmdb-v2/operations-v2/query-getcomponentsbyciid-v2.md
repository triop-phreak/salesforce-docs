---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aea0e808fa657909f9cba971e44280a986e6beae91d77460615204c766373669
title: Get Components for Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/query-getcomponentsbyciid-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-getcomponentsbyciid-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d742a96933b049a67d96deb18617e069fc95e4f77cadeb3164ec05d4a561e7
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

**See Also**  


-   [Configuration Management Database GraphQL V2 API (POST)](https://developer.salesforce.com/docs/service/agentforce-it-service/graphql-api-cmdb-it-service-canonical-v2.md#configuration-management-database-graphql-v2-api-post)

## Request

### JSON example

```nolang
query GetComponentsByCnfgItemId {
   getComponentsByCnfgItemId(
       cnfgItemId: 6460949
       createdOn: "1775194238352"
       componentCnfgItemType: "SD_NeAd"
       lastModifiedOn: "1764831587989"
       pageNumber: null
       pageSize: null
   ) {
       id
       componentCnfgItems {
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
|`componentCnfgItemType`|String|The developer name of the configuration item type definition for the component type to return.|Required|67.0|
|`createdOn`|String|The date and time the record was created.|Optional|68.0|
|`id`|Integer|The unique integer identifier of the parent configuration item whose child components you want to retrieve.|Required|67.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|Optional|68.0|
|`pageNumber`|Integer|The page number of the results to return. Use with `pageSize` for pagination.|Required|67.0|
|`pageSize`|Integer|The maximum number of component configuration item records to return per page.|Required|67.0|

## Response

### JSON example

```nolang
{
   "data": {
       "getComponentsByCnfgItemId": {
           "cnfgItemId": "6460949",
           "createdOn": "1775194238352",
           "componentCnfgItemType": "SD_NeAd",
           "lastModifiedOn": "1764831587989",
           "pageNumber": null,
           "pageSize": null,
           "componentCnfgItems": [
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
|`id`|Integer|The unique integer identifier of the parent configuration item that was queried.|67.0|
|`componentCnfgItems`|[componentCnfgItems](#componentcnfgitems)|An array of component configuration item objects for the current page.|67.0|

## ComponentCnfgItems

### JSON example

Each element in the `componentCnfgItems` array is a component configuration item object. You can request the `id` field and any configuration item attributes by their developer name in the query.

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
|`id`|Integer|The unique integer identifier of the component configuration item.|67.0|

**note:** You can request any available configuration item attribute in the `componentCnfgItems` selection by using its developer name. For example, `SD_AsNa`, `SD_OpSy`. The response includes only the fields you request. To learn more, see Configuration Item Types and Attributes.

