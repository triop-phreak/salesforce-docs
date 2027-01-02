---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22d028797bf6caa7583342f9bfb70050d3d2abde619dbc73b7358680b54119bd
title: ConnectApi.RemainingReserveOutputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-remaining-reserve-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-remaining-reserve-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c10321bfed1e16946d87168916d0b49b6936a2ef2150f649b02b5a3b715bcf6b
products:
  - Insurance
---

# ConnectApi.RemainingReserveOutputRep

Output representation for the remaining reserve amount and scope after the payment is processed.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`remainingReserveAmount`|Double|Reserve amount remaining after the payment is processed.|68.0|
|`reserveLimitRecordId`|String|ID of the claim financial reserve limit record associated with a setup-time reserve. Shows null for a runtime reserve.|68.0|
|`scope`|String|Scope of the reserve. For a setup-time reserve, the value is `Org` or `Product`. For a runtime reserve, the value is `Claim` or `ClaimCoverage`.|68.0|

