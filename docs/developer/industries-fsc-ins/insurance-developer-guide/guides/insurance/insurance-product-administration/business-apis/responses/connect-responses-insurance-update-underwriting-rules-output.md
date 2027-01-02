---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a59c13444363ff2ea41ef084947a8b2837c408988c290da71195b24c7553bd9a
title: Insurance Update Underwriting Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/responses/connect-responses-insurance-update-underwriting-rules-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-update-underwriting-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7e21d135c3b2bb2a06432640b962dfbdbd0f841ae520450e25c14a508683e2f
products:
  - Insurance
---

# Insurance Update Underwriting Rules

Output representation details of the insurance update underwriting rules request.

## JSON Example

This example shows a sample success response.


```nolang
{
  "underwritingRuleId": "11pxx0000005RE4AAM",
  "isActive": false,
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Underwriting Rules Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-underwriting-rules-error.md)[]|List of errors encountered during the processing of the API request.|Big, 63.0|63.0|
|`isActive`|Boolean|Indicates whether the rule is active (`true`) or not (`false`).|Big, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Big, 63.0|63.0|
|`underwritingRuleId`|String|ID of the underwriting rule.|Big, 63.0|63.0|

