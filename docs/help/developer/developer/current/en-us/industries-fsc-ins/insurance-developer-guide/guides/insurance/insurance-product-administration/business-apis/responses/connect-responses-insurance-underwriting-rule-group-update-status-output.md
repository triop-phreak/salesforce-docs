---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b50a0b445db63e13ad9d32bd5adce2d7358e4cf582af09f3a8fdfb0195b080cf
title: Insurance Underwriting Rule Group Update Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-product-administration/business-apis/responses/connect-responses-insurance-underwriting-rule-group-update-status-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-underwriting-rule-group-update-status-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdf383fa77f0e9b2bda341442b820b136976fe32bed338be346480df8ef06c28
products:
  - Insurance
---

# Insurance Underwriting Rule Group Update Status

Output representation of insurance underwriting rule group update status request.

## JSON Example


```nolang
{
"success": "true",
"underwritingRuleGroupId": "1KQxx0000004C92GAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`success`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`). |Big, 63.0|63.0|
|`underwritingRuleGroupId`|String|ID of the underwriting rule group whose ruleset status is updated.|Big, 63.0|63.0|

