---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fddb5fe5251d0862fe038ca5db852376aa89e0b337ec5f579e758a82c9998447
title: Insurance Create Underwriting Rules
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/responses/connect-responses-insurance-create-underwriting-rules-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-create-underwriting-rules-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 733ca509dd2b2e752b585e6b858fd016962a4d43d46936309ab3808ac029b767
products:
  - Insurance
---

# Insurance Create Underwriting Rules

Output representation details of insurance create underwriting rules request.

## JSON Example

This example shows a sample success response.


```nolang
{
  "underwritingRuleGroupId": "u8ixx0000007MnhEAI",
  "underwritingRuleId": "11Oxx0000007MnhEAE",
  "apiName": "ExampleApiName",
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|API name of the underwriting rule.|Big, 63.0|63.0|
|`errors`|[Insurance Underwriting Rules Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-underwriting-rules-error.md)[]|List of errors encountered during the processing of the API request.|Big, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the request is successful (`true`) or not (`false`).|Big, 63.0|63.0|
|`underwritingRuleGroupId`|String|ID of the underwriting rule group.|Big, 63.0|63.0|
|`underwritingRuleId`|String|ID of the underwriting rule.|Big, 63.0|63.0|

