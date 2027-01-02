---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 431a0b455c399061f959f5fd3053b47dbc2c681d2872832452cf79da997583d4
title: Query Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/query-cibyid.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/query-cibyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0587a2d6d52099702269ca16d964583ffd61c80512708fe3d4a55337bc2fd498
products:
  - Agentforce IT Service
---

# Query Configuration Item

Query a configuration item by its unique identifier. This operation returns detailed information for a single configuration item.

## Special Access Rules

To query a configuration item, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner
-   IT Service Configuration Item Type Reader

## Request

### JSON example

```nolang
query CiById {
  ciById(id: 345672) {
    id

    cnfgItemTypeDef {
      component
      developerName
      name
    }

    discoveryInformation {
      createdBySource
      firstDiscoveredBy
      firstDiscoveredOn
      lastDiscoveredBy
      lastDiscoveredOn

      lastDiscoveredBySource {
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
|`id`|Integer|The unique identifier of the configuration item to retrieve.|Required|66.0|

## Response

### JSON example

```nolang
{
  "data": {
    "ciById": {
      "id": 6460947,
      "ciTags": {
        "totalElements": 1,
        "ciTags": [
          {
            "type": "KEY_VALUE",
            "key": "searchtags",
            "keyId": 764952,
            "valueId": 859952,
            "value": "s1"
          }
        ]
      },
      "cnfgItemTypeDef": {
        "component": false,
        "developerName": "SD_AwEcIn",
        "name": "AWS EC2 Instance"
      },
      "discoveryInformation": {
        "createdBySource": "Aws",
        "firstDiscoveredBy": "Aws",
        "firstDiscoveredOn": 1765929600000,
        "lastDiscoveredBy": "Aws",
        "lastDiscoveredOn": 1765929600000,
        "lastDiscoveredBySource": [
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
|`id`|Integer|The unique integer identifier of the configuration item.|66.0|
|`name`|String|The descriptive name of the Configuration Item.|66.0|
|`createdOn`|String|The date and time the record was created.|66.0|
|`cnfgItemTypeDef`|[CnfgItemTypeDef](#cnfgitemtypedef)|The configuration item type definition.|66.0|
|`ciTags`|[CiTags](#citags)|The tags associated with the configuration item.|67.0|
|`discoveryInformation`|[DiscoveryInformation](#discoveryinformation)|Information about sources that have discovered this configuration item and when.|66.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|66.0|
|Attribute (by developer name)|String|Any configuration item attribute you request in the query is returned with its developer name as the key (for example, `SD_OpSy`—Operating system). The response includes only the attributes you request.|66.0|

## CnfgItemTypeDef

Configuration item type definition returned when requested in the query.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`component`|Boolean|Indicates whether the configuration item type is a component type.|66.0|
|`developerName`|String|The developer name of the configuration item type. To retrieve the list of available CI type developer names programmatically, query the [CnfgItemTypeDef](https://developer.salesforce.com/docs/service/tooling-apis/tooling-api-objects-cnfgitemtypedef.md) object.|66.0|
|`name`|String|The display name of the configuration item type.|66.0|

## CiTags

Configuration item type tags returned when requested in the query.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`key`|BigInteger|The tag key or name.|67.0|
|`keyId`|BigInteger|The unique identifier of the tag key.|67.0|
|`type`|String|The tag type: `KEY_VALUE` (key-value pair) or `KEY_ONLY` (key only).|67.0|
|`value`|String|The tag value. This field is null for `KEY_ONLY` tags.|67.0|
|`valueId`|String|The unique identifier of the tag value. This field is null for `KEY_ONLY` tags.|67.0|

## DiscoveryInformation

Contains information about sources that have discovered this configuration item, along with the date and time of discovery.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`createdBySource`|String|The source that created the configuration item.|66.0|
|`firstDiscoveredBy`|String|The source that first discovered the configuration item.|66.0|
|`firstDiscoveredOn`|Integer|The date and time when the configuration item was first discovered (milliseconds since epoch).|66.0|
|`lastDiscoveredBy`|String|The source that last discovered the configuration item.|66.0|
|`lastDiscoveredOn`|Integer|The date and time when the configuration item was last discovered (milliseconds since epoch).|66.0|
|`lastDiscoveredBySource`|Array of [LastDiscoveredBySource](#lastdiscoveredbysource)|List of discovery events with date and source.|66.0|

## LastDiscoveredBySource

Each element in the `lastDiscoveredBySource` array contains the following fields.

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`date`|Integer|The date and time when the configuration item was last discovered by this source (milliseconds since epoch).|66.0|
|`source`|String|The source that performed the discovery.|66.0|

When using the `ciById` operation, you can request any available attribute to be included in the response. The attributes you can include:

-   Standard Attributes: Many attributes are available out-of-the-box.
-   Custom Attributes: You can create and include custom attributes using the sObject API.

Add any attribute using its Developer Name (for example, `SD_AsNa`—Asset Name) to specify exactly which information you want to receive for your Configuration Items (CIs).

