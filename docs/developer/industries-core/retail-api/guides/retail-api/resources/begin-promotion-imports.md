---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb41efd2140058610cacf37f0375559d18f19e374b8bc8f76d2faadc2ab6ef66
title: Begin Promotion Import
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/resources/begin-promotion-imports.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/begin-promotion-imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d44ee559290a43ed94106e1ebf72fe4a1d9c1e67b260631b9247cd12a02bd88
products:
  - Consumer Goods
---

# Begin Promotion Import

This endpoint initializes a promotion import from an external system. You can group a set of promotions using the import ID, retrieved by thie end point. This endpoint announces that the import contains a specified number of promotions to be processed. The system can import the promotions, create, and update them, and trigger a promotion calculation for the given promotions. The status of the import can be monitored with the `GET_PROMOTION_IMPORT_STATUS` endpoint.

## Resource


```nolang
promotions/initialize
```

## Available Version

55

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
    "nrOfItems": 500,
    "salesOrg": "0001"
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nrOfItems`|Integer|Number of items that are imported under the given handle. <ul><li>`Minimum Value : 1`</li><li>`Maximum Value: 10000`</li></ul>|Required|55|
|`timeout`|Integer|Indicates the timeout in seconds. In the event of a time out, no further messages will be accepted for the import IDs. <br/>The default value is 300 seconds.|Optional|55|
|`salesOrg`|SalesOrgName|Indicates the name of the sales organization.|Required|55|

## Response Body for POST

[Begin Promotion Import Output Representation](https://developer.salesforce.com/docs/industries/retail-api/responses/connect-begin-promotion-imports-output.md)

