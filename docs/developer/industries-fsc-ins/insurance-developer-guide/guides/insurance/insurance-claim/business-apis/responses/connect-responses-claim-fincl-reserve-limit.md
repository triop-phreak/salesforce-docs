---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 207f3ce6369a115c8ea65ae61a777f0853256b08dd515c3544012d560f9f048e
title: Claim Financial Reserve Limit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28b41a50103b416d97ec6081d366ac1d70fc260b504e151e286880862e2e0fc8
products:
  - Insurance
---

# Claim Financial Reserve Limit

Output representation of the created claim reserve limit.

## JSON Example


```nolang
{
  "claimFinclReserveLimitId": "2l1xx0000000001AAA",
  "errors": [],
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`claimFinclReserve​LimitId`|String|ID of the claim reserve limit record that's created.|Big, 68.0|68.0|
|`errors`|[Error Detail []](connect-responses-error-details.md)|List of errors, including detailed information about each error.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the claim reserve limit was created successfully (`true`) or not (`false`).|Big, 68.0|68.0|

