---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3060d33c6675536dd00836b264294cd9b08f1df8384e57a2d3900e10b73118
title: ConnectApi.RemainingReserveRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-remaining-reserve.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-remaining-reserve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b863628cc0b397a69092bbcc7c36f89d928e58f9eee89d15b15a1e6e9466f0d3
products:
  - Insurance
---

# ConnectApi.RemainingReserveRep

Output representation for the remaining reserve amount and scope after the payment is processed.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`remainingReserveAmount`|Double|Reserve amount remaining after the payment is processed.|68.0|
|`reserveLimitRecordId`|String|ID of the claim financial reserve limit record associated with a setup-time reserve. Shows null for a runtime reserve.|68.0|
|`scope`|String|Scope of the reserve. For a setup-time reserve, the value is `Org` or `Product`. For a runtime reserve, the value is `Claim` or `ClaimCoverage`.|68.0|

