---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83eb91eae6e797074e3eca934f422490f0d9923214325c437e0d573261eb32d1
title: Insurance Product Discovery Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-product-discovery-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-product-discovery-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f81f3105be72f3d2f0051e895678885d6a6dd0dacf4331b4437abee18ccc6f54
products:
  - Insurance
---

# Insurance Product Discovery Validation Response

Output representation of the product discovery validation result, including whether the product’s discovery setup is valid and any related errors or informational messages.

## JSON Example


```nolang
{
  "isValid": false,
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
  "infos": [
    {
      "code": "SF-INS-DSAV-00043",
      "message": "If you’ve recently made changes to decision tables used by product discovery, ensure they are refreshed."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|Errors encountered during validation. This list includes request-level failures, such as a missing product identifier or a product that can’t be found, and discovery setup failures, such as a missing or inactive price book entry, selling model, pricing procedure, or decision table configuration.|Big, 68.0|68.0|
|`infos`|[Insurance Design Advisor Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-details-output.md)[]|Informational messages about the validation context. For example, pricing procedure validation can be skipped when pricing is disabled for product discovery (`SF-INS-DSAV-00042`), and a reminder can indicate that decision tables may need a refresh (`SF-INS-DSAV-00043`).|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether the product discovery setup is valid (`true`) or not (`false`). This value is `true` when no errors are detected.|Big, 68.0|68.0|

