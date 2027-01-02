---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ac8433b05456ba7fcf007dd4721101af6a26985398bd5a90414a8f61a1ccab
title: Credit Memo Apply List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-credit-memo-apply-list-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-apply-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ee1ea22be7d82c14cc309b1780e2eab843d73b44485d2b553a5e5ca36160c83
products:
  - Revenue Cloud
---

# Credit Memo Apply List

Output representation of the list of applied credit memo results.

## JSON Example


```nolang
{
  "applyCreditResults" : [ {
    "appliedToId" : "3ttxx000000003FAAQ",
    "errors" : null,
    "id" : "4sFxx00000002ppEAA",
    "success" : true
  }, {
    "appliedToId" : "3ttxx0000000001AAA",
    "errors" : null,
    "id" : "4sFxx00000002pqEAA",
    "success" : true
  } ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`applyCredit​Results`|[Credit Memo Apply](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-credit-memo-apply-output.md)[]|Output list of the applied credit memo results.|Big, 62.0|62.0|

