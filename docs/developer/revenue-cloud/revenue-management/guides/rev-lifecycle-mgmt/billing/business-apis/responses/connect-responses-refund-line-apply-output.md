---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e595af53eb1438c3e9e400a64d94967789ac3f6cf9bab28f297d943020f8e5d7
title: Refund Line Applied Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-refund-line-apply-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-refund-line-apply-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e203ff21a86846f73317640d816ef8ffd5f87be841731180ca01c48e6a2af178
products:
  - Revenue Cloud
---

# Refund Line Applied Response

Output representation of the details of an applied refund. This representation includes the properties of a refund line, such as the date when the refund is applied against a payment and ID of the refund line record.

## JSON Example


```nolang
{
  "appliedDate": "2020-08-11T08:09:01.000Z",
  "id": "0dRR000000000CsMAI"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`appliedDate`|String|Date when the refund is applied against a payment.|Big, 64.0|64.0|
|`id`|String|ID of the refund line record.|Big, 64.0|64.0|

