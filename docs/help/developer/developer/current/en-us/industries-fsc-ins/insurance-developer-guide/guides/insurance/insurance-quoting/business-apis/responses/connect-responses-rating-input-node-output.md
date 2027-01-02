---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f274cc02343ea0d136d73e8abdddb2f7bb2bbab209279101b67e4991f8a0e38
title: Rating Input Node Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-rating-input-node-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-rating-input-node-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43e9ab6f58534102a0540a3a8c27f25b31492482ec79af6fa3dd51d9cec3462d
products:
  - Insurance
---

# Rating Input Node Response

Output representation of a single node in the rating input hierarchy.

## JSON Example


```nolang
{
  "additionalFields": {},
  "attributes": {},
  "instanceKeys": [
    "Key1"
  ],
  "productCode": "ProductCode1"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalFields`|Map\<String, Object>|Map of additional fields that must be updated in the quote context.|Big, 66.0|66.0|
|`attributes`|Map\<String, Object>|Map of product-specific attributes in key-value pairs that are used to determine pricing.|Big, 66.0|66.0|
|`instanceKeys`|String[]|List of the instance keys for the product hierarchy.|Big, 66.0|66.0|
|`productCode`|String|Unique code to identify a product.|Big, 66.0|66.0|

