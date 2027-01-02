---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d87f91b766b4788ef3c0351dd41aef6f6a98f0a6bd690e91d2141acae38d954
title: Inventory Visibility Product Transfer Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/resources/connect-resources-inventory-visibility-action.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-resources-inventory-visibility-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69cf5ec63e63cb52304f4f4869993bbd9cbb2e7c7f9d36f403612556aa3582b
products:
  - Automotive
---

# Inventory Visibility Product Transfer Action

Returns the results for vehicle inventory transfer action search based on the inventory visibility actions configuration defined by the admin.

## Resource


```nolang
/connect/inventory-visibility/actions
```

## Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/inventory-visibility/actions
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`actionName`|String|The name of the inventory action type. This list is based on the inventory visibility action configuration. Possible value is:<ul><li>`ProductTransfer`</li></ul>|Required|59.0|

## Request Body for POST

### JSON Example


```nolang
{
  "items": [
    {
      "serializedProductId": "0jRxx000000009hEAA",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    },
    {
      "serializedProductId": "0jRxx00000000BJEAY",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    },
    {
      "serializedProductId": "0jRxx00000000CvEAI",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    }
  ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`items`|[Inventory Actions Item Input](https://developer.salesforce.com/docs/industries/automotive-cloud/requests/connect-requests-inventory-actions-input-item.md)[]|Details to perform the inventory product transfer.|Required|59.0|

## Response Body for POST

[Inventory Actions Result](https://developer.salesforce.com/docs/industries/automotive-cloud/responses/connect-responses-inventory-actions-result.md)

