---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc016a8b860dfc5482d605968c509597cd17b6f6ac5ddbbdd70e8d4cb8926bfd
title: Members With Plans Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-members-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-members-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24f38964ea6e444346424122e8aac0a7511820ed1f5ee0846f14caeef50c17c5
products:
  - Insurance
---

# Members With Plans Response

Details returned after a family of group census members and their plans is added or updated. The response includes a success flag, top-level errors, and per-member results.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true,
  "members": [
    {
      "errors": [],
      "memberId": "0r6xx000000001aEAA",
      "memberPlans": [
        "0r8xx000000004kEAA"
      ]
    },
    {
      "errors": [],
      "memberId": "0r6xx000000002bEAA",
      "memberPlans": [
        "0r8xx000000005lEAA"
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of top-level errors. This list doesn't include member-specific error details. The list is empty when `isSuccess` is `true`.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the process completed successfully (`true`) or not (`false`).|Big, 68.0|68.0|
|`members`|[Member With Plans Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-member-with-plans.md)[]|Details of the individual members and their plans.|Big, 68.0|68.0|

