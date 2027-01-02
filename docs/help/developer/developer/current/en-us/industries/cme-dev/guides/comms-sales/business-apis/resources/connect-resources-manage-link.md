---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02436b12d20c045cbf29a3ba30c4bf5a09ef2ec5254cb224bdc869f111f3278f
title: Manage Links (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/resources/connect-resources-manage-link.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-resources-manage-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ef654474ae969ae7c8ef1b0f448d8693651ea58436588922ba6518f393e2e5c
products:
  - Industry Solutions
---

# Manage Links (POST)

Link or unlink related line items for one or more source line items under Relies On rules.

## Resource


```nolang
/connect/comms-sales/linear-relationships/actions/manage-link
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/comms-sales/linear-relationships/actions/manage-link
```

Where, `YOUR_INSTANCE` is a variable.

## Available Version

68.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "manageLinksRequest": [
    {
      "sourceLineItemId": "801xx0000012AbcAAE",
      "relatedItemIdsToLink": ["801xx0000012DefAAE"],
      "relatedItemIdsToUnlink": ["801xx0000012GhiAAE"]
    }
  ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`manageLinksRequest`|Object[]|List of per-source line item link-management instructions.|Optional|68.0|

## Response Body for POST

[Manage Links Response](https://developer.salesforce.com/docs/industries/cme-dev/responses/connect-responses-manage-links-output.md)

