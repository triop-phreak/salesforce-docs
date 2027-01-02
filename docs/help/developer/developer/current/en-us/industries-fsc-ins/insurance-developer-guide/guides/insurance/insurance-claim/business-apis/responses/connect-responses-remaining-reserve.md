---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c9420d25dcaafc0277136218700f410a0e29f0065f2d21d8f323f6e4acc3b0f
title: Remaining Reserve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-remaining-reserve.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-remaining-reserve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 010fe42e248e810014eba5e2c8001ccc5cb08be157dd155eba47601ba0728757
products:
  - Insurance
---

# Remaining Reserve

Output representation for the remaining reserve amount and scope after the payment is processed.

## JSON Example


```nolang
{
  "remainingReserveAmount": 2500.00,
  "reserveLimitRecordId": null,
  "scope": "ClaimCoverage"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`remainingReserve​Amount`|Double|Reserve amount remaining after the payment is processed.|Small, 68.0|68.0|
|`reserveLimit​RecordId`|String|ID of the claim financial reserve limit record associated with a setup-time reserve. Shows `null` for a runtime reserve.|Small, 68.0|68.0|
|`scope`|String|Scope of the reserve. For a setup-time reserve, the value is `Org` or `Product`. For a runtime reserve, the value is `Claim` or `ClaimCoverage`.|Small, 68.0|68.0|

