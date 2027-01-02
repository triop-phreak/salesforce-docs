---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8323c17328030c6aa1ca14734b7b3148b6c937cde6c8377a90a649d89abc5426
title: Begin Promotion Import Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/requests/begin-promotion-imports-input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/begin-promotion-imports-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96f1f71583be4f70391b5d6490360b0461e97ef2e3f98378fab0587a866f8265
products:
  - Consumer Goods
---

# Begin Promotion Import Input

Input representation of the promotion import object.

## JSON Example


```nolang
{
    "nrOfItems": 500,
    "salesOrg": "0001"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`nrOfItems`|Integer|Number of items that are imported under the given handle. <ul><li>`Minimum Value : 1`</li><li>`Maximum Value: 10000`</li></ul>|Required|55|
|`timeout`|Integer|Indicates the timeout in seconds. In the event of a time out, no further messages will be accepted for the import IDs. <br/>The default value is 300 seconds.|Optional|55|
|`salesOrg`|SalesOrgName|Indicates the name of the sales organization.|Required|55|

