---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f3810fef383ff212d49f0526cf6d36c9aa3ae2668d90edbb9a0ec5b9c531494
title: Payment Line Apply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-payment-line-apply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-payment-line-apply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d12df3e91327b687040ad4fb2064435153d66e4b92111a284910d748ae1382e
products:
  - Revenue Cloud
---

# Payment Line Apply

Output representation of the details of the applied payment line. The details include the ID of the payment record and date when the payment line was applied.

## JSON Example


```nolang
{
  "appliedDate": "2020-08-11T08:09:01.000Z",
  "id": "1PLR000000000dDOAQ"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applied​Date`|String|Date when the payment line was applied.|Big, 64.0|64.0|
|`id`|String|ID of the payment line record.|Big, 64.0|64.0|

