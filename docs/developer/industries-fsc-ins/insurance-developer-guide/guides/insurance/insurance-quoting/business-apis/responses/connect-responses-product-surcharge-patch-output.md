---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b62f9466eaa41b5778204d3f841facc929c3932da0ea9f4cc3b97dd33ca4de58
title: Product Surcharge Patch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-product-surcharge-patch-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-product-surcharge-patch-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67aa6e2f691257360a1982ae9fe0c47bd91c3697c60b548d4b87da887b8b9971
products:
  - Insurance
---

# Product Surcharge Patch

Output representation of product surcharge update.

## JSON Example

This request shows a sample success response.


```nolang
{
"errors":[]
"isSuccess":true
"productSurchargeId":"1Xrxx000000003F"
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail Output](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-detail-output.md)[]|List of errors encountered during the processing of the API request.|Big, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`). |Big, 63.0|63.0|
|`productSurchargeId`|String|ID of the product surcharge.|Big, 63.0|63.0|

