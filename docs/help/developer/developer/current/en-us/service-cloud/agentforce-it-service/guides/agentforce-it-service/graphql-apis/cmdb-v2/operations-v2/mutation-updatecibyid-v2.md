---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b0605d3647a657a3a2b90be1f35e53746786b28a1d6686840e5cf5e890ca930
title: Update Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/cmdb-v2/operations-v2/mutation-updatecibyid-v2.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-updatecibyid-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df3db06a5fe908fb50bcd67c12cc89aef4cd4f31baea10e02f1af434712fcece
products:
  - Agentforce IT Service
---

# Update Configuration Item

Update one or more attributes of an existing configuration item specified by its unique identifier. Update a subset of attributes or all attributes in a single request.

## Special Access Rules

To update a configuration item, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

**See Also**  


-   [REST API Developer Guide: sObject Basic Information](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm)

## Request

### JSON example

```nolang
mutation UpdateConfigurationItemById {
  updateConfigurationItemById(
    input: {
      SD_AsNa: "Office Printer"
      SD_SeIpAd: "10.10.10.10"
      id: "6249301"
    }
  ) {
    id
    lastModifiedOn
    modifiedAttributes {
      attributeDeveloperName
      modifiedValue
    }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|ID|The unique identifier of the configuration item to update.|Required|67.0|
|`attributeDeveloperName`|String|The developer name of the configuration item attribute to update. You can specify multiple attributes in a single request.|Required|67.0|

## Response

### JSON example

```nolang
{
  "data": {
    "UpdateConfigurationItemById": {
      "id": 6249301,
      "lastModifiedOn": "1764831587989",
      "modifiedAttributes": [
        {
          "attributeDeveloperName": "SD_AsNa",
          "modifiedValue": "abc"
        },
        {
          "attributeDeveloperName": "SD_SeIpAd",
          "modifiedValue": "10.10.10.10"
        }
      ]
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique integer identifier of the updated configuration item.|67.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|67.0|
|`modifiedAttributes`|[ModifiedAttributes](#modifiedattributes)|An array of objects containing the developer names and values of the attributes that were updated.|67.0|

## ModifiedAttributes

### JSON example

An array of objects containing the developer names and values of the attributes that were updated in the configuration item.

```nolang
{
  "modifiedAttributes": [
    {
      "attributeDeveloperName": "SD_AsNa",
      "modifiedValue": "abc"
    },
    {
      "attributeDeveloperName": "SD_SeIpAd",
      "modifiedValue": "10.10.10.10"
    }
  ]
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`attributeDeveloperName`|String|The developer name of the updated attribute.|67.0|
|`modifiedValue`|String|The new value assigned to the attribute after the update operation.|67.0|

**note:** When using the `updateConfigurationItemById` operation, you can update any available attribute using its Developer Name. The attributes you can update include:

-   Standard Attributes—Attributes are available out-of-the-box.
-   Custom Attributes—Create and include custom attributes using the sObject API.

Add any attribute using its Developer Name. For example, `SD_AsNa`—Asset Name to specify exactly which attributes you want to update for your Configuration Items (CIs).

