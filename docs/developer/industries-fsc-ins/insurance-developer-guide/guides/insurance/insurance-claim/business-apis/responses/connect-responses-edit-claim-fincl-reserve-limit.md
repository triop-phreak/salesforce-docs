---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f9f3cc6f825e5b43e3da692e6263a695cd237bcc62e7a24994f4a60f775f160
title: Edit Claim Financial Reserve Limit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-edit-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-edit-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef34bbf79644cd2b799ccbea68e8a8e5197e68f51a029196c96ad58ddfc5480a
products:
  - Insurance
---

# Edit Claim Financial Reserve Limit

Output representation of the edited claim reserve limit record.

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
|`claimFinclReserve​LimitId`|String|ID of the claim reserve limit record that's updated.|Big, 68.0|68.0|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors, including detailed information about each error.|Small, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the claim reserve limit is updated successfully (`true`) or not (`false`).|Big, 68.0|68.0|

