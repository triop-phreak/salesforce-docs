---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea13742076e958006183d67f01c0ceb61d22b403d7901e9acdaca76ca92cd7c6
title: Insurance Product Hierarchy Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-product-hierarchy-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-hierarchy-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b4d8f3ef6d7ff0fe77def9695328bb8d50eeb03db1eaf947b58973b3fd9cc7f
products:
  - Insurance
---

# Insurance Product Hierarchy Validation Result

Output representation of the validation result for a single product in the root product hierarchy. The response includes products that failed at least one design-time check.

## JSON Example


```nolang
{
  "productId": "01txx0000006iPtAAI",
  "productName": "Vehicle",
  "errors": [
    {
      "code": "SF-INS-DSAV-00004",
      "message": "The product isn’t associated with a product selling model option. Associate the product with a product selling model option."
    },
    {
      "code": "SF-INS-DSAV-00011",
      "message": "The product doesn’t have a price book entry. Create a price book entry for the product."
    }
  ],
  "infos": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)[]|Validation errors found for this related product. Each entry includes an error code and a message that describes how to resolve the failure.|Big, 68.0|68.0|
|`infos`|[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)[]|Informational messages for this product. Each entry includes a code and a message.|Big, 68.0|68.0|
|`productId`|String|ID of the child product associated with the root insurance product identified by `productId` in the top-level response.|Big, 68.0|68.0|
|`productName`|String|Name of the child product.|Big, 68.0|68.0|

