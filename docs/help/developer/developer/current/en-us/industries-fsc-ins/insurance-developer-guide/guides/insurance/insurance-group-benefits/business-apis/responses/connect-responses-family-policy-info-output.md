---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c249d3bd817d2cf36155340cbf0d4ebb8866212c273b1ad291a3e86df7a4a24
title: Family Policy Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-family-policy-info-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-family-policy-info-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6de8db4b5dda3f40e469bd8b2725c35af6ae61d72176422e12ac1ba97b1c548
products:
  - Insurance
---

# Family Policy Details

Output representation for individual group policy information.

## JSON Example


```nolang
{
  "plan": "Gold Plan",
  "policy": "0YTp00000004C9wAAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`plan`|String|Name of the plan that's associated with the policy.|Small, 65.0|65.0|
|`policy`|String|ID of the insurance policy that's created or updated.|Small, 65.0|65.0|

