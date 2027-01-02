---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b1668f751a32250aacd620b52ee219bd6e46fe5d3a29d800c0d9e21983dae55
title: Sample Management Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-sample-management-output.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-sample-management-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffe7d10c5a8d26ee5493fcf54df3e1613dce759b26c81249fc24e30bf4b05509
products:
  - Manufacturing
---

# Sample Management Output

Output representation of the response for a Product Requirement Specification operation.

## JSON Example


```nolang
 {
    "requestUniqueId": "req-98765-xyz",
    "status": "SUCCESS",
    "message": "Product Requirement Specification retrieved successfully",
    "data": {
      "id": "0Dm5g000000KyZ3CAK",
      "name": "Pharmaceutical Grade Tablet Specification",
      "status": "Active",
      "priority": "High",
      "productRequirementSpecificationVersions": [
        {
          "id": "0Dn5g000000LmN4CAK",
          "name": "Version 2.0",
          "version": 2,
          "purpose": "Define specifications for manufacturing pharmaceutical tablets",
          "effectiveDate": "2024-02-01T00:00:00.000Z",
          "productRequirementSpecificationItems": [
            {
              "id": "0Do5g000000MpQ5CAK",
              "name": "Tablet Weight",
              "category": "Physical",
              "targetValue": "500",
              "tolerance": "5",
              "unitOfMeasureId": "UoM5g000000AbCdEFG"
            },
            {
              "id": "0Do5g000000MpQ6CAK",
              "name": "Dissolution Rate",
              "category": "Chemical",
              "targetValue": "85",
              "tolerance": "5",
              "unitOfMeasureId": "UoM5g000000AbCdEFH"
            }
          ]
        }
      ]
    },
    "errors": null
  }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`data`|[Product Requirement Specification Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-output.md)[]|The resulting Product Requirement Specification data|Small, 66.0|66.0|
|`errors`|[Product Requirement Specification Error Detail](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-product-requirement-specification-error-detail.md)[]|A list of errors. Null if the operation was successful|Small, 66.0|66.0|
|`message`|String|A message confirming the result of the operation|Small, 66.0|66.0|
|`requestUniqueId`|String|The unique ID from the request, used for tracing|Small, 66.0|66.0|
|`status`|String|The status of the operation|Small, 66.0|66.0|

