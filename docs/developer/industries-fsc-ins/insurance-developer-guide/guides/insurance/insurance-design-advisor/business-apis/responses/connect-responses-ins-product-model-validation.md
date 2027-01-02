---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ce71ca6e184a98bf52b596e2ed79bdabd73419d93d3ad88dd778ab76125563
title: Insurance Product Model Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-product-model-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-model-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a0bd771c8f5f785e47128910281dea3ee1566c8ac5f0c9c7a72aa88e1224d8d
products:
  - Insurance
---

# Insurance Product Model Validation Response

Output representation of the validation results for a product model and its hierarchy.

## JSON Example


```nolang
{
  "errors": [],
  "isValid": false,
  "productId": "01txx0000006iPnAAI",
  "products": [
    {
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
      "productId": "01txx0000006iPtAAI",
      "productName": "Vehicle"
    }
  ],
  "infos": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|Request-level errors that aren’t specific to a product in the hierarchy, such as a missing or invalid `productId`, insufficient access, or an unexpected server error. This list is empty when per-product validation runs. Product-specific failures are returned in `products`.|Big, 68.0|68.0|
|`infos`|[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)[]|Informational messages for the root product. Each entry includes a code and a message.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether all products in the hierarchy passed validation (`true`) or not (`false`).|Big, 68.0|68.0|
|`productId`|String|ID of the insurance product that’s validated.|Big, 68.0|68.0|
|`products`|[Insurance Product Hierarchy Validation Result](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-hierarchy-validation.md)[]|Related products in the root product hierarchy that have configuration errors. Each entry identifies a product and lists the validation failures for that product.|Big, 68.0|68.0|

