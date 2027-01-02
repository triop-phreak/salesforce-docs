---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9320910ad2337f79b8122cbe544c57e93f323d0c468a33061507ef7e142df0c
title: Get Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/query-cibyid-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-cibyid-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b18b574a0c7c8538780ecb8ad8bd60de59b9b932019049339b9dc52b05f0cb3
products:
  - Agentforce IT Service
---

# Get Configuration Item

Query a configuration item by its unique identifier. This operation returns detailed information for a single configuration item.

## Special Access Rules

To query a configuration item, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

**See Also**  


-   [REST API Developer Guide: sObject Basic Information](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)

## Request

### JSON example

```nolang
query GetConfigurationItemById {
  getConfigurationItemById(id: 345672) {
    id
    SD_AsNa
    createdOn
    cnfgItemTags {
      type
      key
      keyId
      value
      valueId       
    }
    cnfgItemTypeDef {
      isComponent
      developerName
      name
    }
    discoverySourceDetails {
      createdBySource
      firstDiscoveredBy
      firstDiscoveredOn
      lastDiscoveredBy
      lastDiscoveredOn
      lastDiscoveredSourceDetails {
        date
        source
      }
    }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|Integer|The unique identifier of the configuration item to retrieve.|Required|67.0|

## Response

### JSON example

```nolang
{
  "data": {
    "getConfigurationItemById": {
      "id": 6460947,
      "createdOn": "1775194238352",
      "cnfgItemTags": {
        "type": "KEY_VALUE",
        "key": "searchtags",
        "keyId": 764952,
        "value": "s1",
        "valueId": 859952
      },
      "cnfgItemTypeDef": {
        "isComponent": false,
        "developerName": "SD_AwEcIn",
        "name": "AWS EC2 Instance"
      },
      "discoverySourceDetails": {
        "createdBySource": "Aws",
        "firstDiscoveredBy": "Aws",
        "firstDiscoveredOn": 1765929600000,
        "lastDiscoveredBy": "Aws",
        "lastDiscoveredOn": 1765929600000,
        "lastDiscoveredSourceDetails": [
          {
            "date": 1765929600000,
            "source": "Aws"
          }
        ]
      }
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdOn`|String|The date and time the record was created.|67.0|
|`cnfgItemTypeDef`|[CnfgItemTypeDef](#cnfgitemtypedef)|The configuration item type definition.|67.0|
|`discoverySourceDetails`|[DiscoverySourceDetails](#discoverysourcedetails)|Information about sources that have discovered this configuration item and when.|67.0|
|`id`|Integer|The unique integer identifier of the configuration item.|67.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|67.0|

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

## CnfgItemTypeDef

Configuration item type definition returned when requested in the query.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`isComponent`|Boolean|Indicates whether the configuration item type is a component type (`true`) or not (`false`).|67.0|
|`developerName`|String|The developer name of the configuration item type. To retrieve the list of available CI type developer names programmatically, query the [CnfgItemTypeDef](https://developer.salesforce.com/docs/tooling-apis/tooling-api-objects-cnfgitemtypedef.md) object.|67.0|
|`name`|String|The display name of the configuration item type.|67.0|

## DiscoverySourceDetails

Contains information about sources that have discovered this configuration item, along with the date and time of discovery.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdBySource`|String|The source that created the configuration item.|67.0|
|`firstDiscoveredBy`|String|The source that first discovered the configuration item.|67.0|
|`firstDiscoveredOn`|Integer|The date and time when the configuration item was first discovered (milliseconds since epoch).|67.0|
|`lastDiscoveredBy`|String|The source that last discovered the configuration item.|67.0|
|`lastDiscoveredOn`|Integer|The date and time when the configuration item was last discovered (milliseconds since epoch).|67.0|
|`lastDiscoveredSourceDetails`|[LastDiscoveredSourceDetails](#lastdiscoveredsourcedetails)[]|List of discovery events with date and source.|67.0|

## LastDiscoveredSourceDetails

Each element in the `lastDiscoveredBySource` array contains the following fields.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`date`|Integer|The date and time when the configuration item was last discovered by this source (milliseconds since epoch).|67.0|
|`source`|String|The source that performed the discovery.|67.0|

When using the `getConfigurationItemById` operation, you can request any available attribute to be included in the response. The attributes you can include:

-   Standard Attributes—Attributes are available out-of-the-box.
-   Custom Attributes—Create and include custom attributes using the sObject API.

Add any attribute using its Developer Name. For example, `SD_AsNa`—Asset Name, to specify exactly which information you want to receive for your Configuration Items (CIs).

