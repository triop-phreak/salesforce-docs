---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a83db382c785dbd8fc5202c8d4fe982ae96a43f73f40ad806ceb0cbac5f12406
title: Insurance Pricing Setup Validation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/responses/connect-responses-ins-pricing-setup-validation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-pricing-setup-validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93cdb040ad0bc5092462e751248329c8326ddc08b48ac25322f9ee7ea6ffade6
products:
  - Insurance
---

# Insurance Pricing Setup Validation Response

Output representation of the pricing setup validation result, including whether the pricing configuration is valid and any related errors.

## JSON Example


```nolang
{
  "isValid": false,
  "errors": [
    {
      "code": "SF-INS-DSAV-00064",
      "message": "Procedure plan effective dates are not valid for the request: the request date does not fall within the effective start and end dates of the applicable procedure plan."
    },
    {
      "code": "SF-INS-DSAV-00066",
      "message": "No product-level procedure plan is defined: the submitted product 01txx0000006iPnAAI does not have a product-level procedure plan configured."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Design Advisor Error Response](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-ins-design-advisor-error-response.md)[]|Errors encountered during validation. This list includes pricing setup failures such as an invalid transaction type, a missing procedure plan, invalid procedure plan dates, an invalid context definition, or a pricing procedure that doesn’t have an active version for the evaluation date.|Big, 68.0|68.0|
|`isValid`|Boolean|Indicates whether the pricing setup is valid (`true`) or not (`false`). This value is `true` when no errors are detected.|Big, 68.0|68.0|

