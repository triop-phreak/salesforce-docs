---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b63369c27dcce2e0789cf10a94eaabb9cb76fa074195c4306b3150402fac588d
title: CME Asset Amend Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-cme-asset-amend-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-cme-asset-amend-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 643b0afb706ed856e69d246df2c2385ac2378b1655c30c7bd087bd8bbb91be77
products:
  - Industry Solutions
---

# CME Asset Amend Response

Review the output envelope returned when a consumer asset amendment is initiated.

## JSON Example


```nolang
{
  "amendResponse": {
    "recordId": "801xx0000012AbcAAE",
    "recordType": "Cart",
    "success": true,
    "errors": []
  }
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`amendResponse`|Object|Revenue ARC amend response containing resulting order or cart record details and error information.|Optional|67.0|

