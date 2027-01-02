---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b04f81b20e931c9f0bb8910c68bf97a906b2090a6690b1fdf50d7081e8b90625
title: Update Configuration Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/graphql-apis/operations/mutation-updatecibyid.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/mutation-updatecibyid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dde71bb1ad8f140104b8daa09af6d2662dc8c2e0c0f28ea229703bf5544279af
products:
  - Agentforce IT Service
---

# Update Configuration Item

Updates one or more attributes of an existing configuration item specified by its unique identifier. You can update a subset of attributes or all attributes in a single request.

## Special Access Rules

To update a configuration item, you must have the following user permissions:

-   IT Service Configuration Item Type Manager
-   IT Service Configuration Item Owner

## Request

### JSON example

```nolang
mutation UpdateCIById {
  updateCIById(
    input: {
      SD_AsNa: "abc"
      SD_SeIpAd: "10.10.10.10"
      id: "6249301"
    }
  ) {
    id
    lastModifiedOn
    updatedAttributes {
      developerName
      value
    }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|ID|The unique identifier of the configuration item to update.|Required|66.0|
|`attributeDeveloperName`|String|The developer name of the configuration item attribute to update. You can specify multiple attributes in a single request.|Required|66.0|

## Response

### JSON example

```nolang
{
  "data": {
    "updateCIById": {
      "id": 6249301,
      "lastModifiedOn": "1764831587989",
      "updatedAttributes": [
        {
          "developerName": "SD_AsNa",
          "value": "abc"
        },
        {
          "developerName": "SD_SeIpAd",
          "value": "10.10.10.10"
        }
      ]
    }
  }
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`id`|Integer|The unique integer identifier of the updated configuration item.|66.0|
|`lastModifiedOn`|String|The date and time the record was last updated.|66.0|
|`updatedAttributes`|[UpdatedAttributes](#updatedattributes)|An array of objects containing the developer names and values of the attributes that were updated.|66.0|

## UpdatedAttributes

### JSON example

An array of objects containing the developer names and values of the attributes that were updated in the configuration item.

```nolang
{
  "updatedAttributes": [
    {
      "developerName": "SD_AsNa",
      "value": "abc"
    },
    {
      "developerName": "SD_SeIpAd",
      "value": "10.10.10.10"
    }
  ]
}
```

### Properties

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`developerName`|String|The developer name of the updated attribute.|66.0|
|`value`|String|The new value assigned to the attribute after the update operation.|66.0|

**note:** When using the `updateCIById` operation, you can update any available attribute using its Developer Name. The attributes you can update include:

-   **Standard Attributes**: Many attributes are available out-of-the-box.
-   **Custom Attributes**: You can create and include custom attributes using the sObject API.

Add any attribute using its Developer Name (for example, `SD_AsNa`—Asset Name) to specify exactly which attributes you want to update for your Configuration Items (CIs).

