---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18a1bb127b43adb49243ccdbeb295b400d8df9e9556ecddcb792842386536918
title: ConnectApi.GetClaimOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-get-claim-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-get-claim-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b7525d92d132f2db50bd80c55716e99bd29a0d1c8fe1a83c1187b00a47636c
products:
  - Insurance
---

# ConnectApi.GetClaimOutputRepresentation

Output representation for the Get Claim action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimDetails`|[`ConnectApi.ClaimDetailOutputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-detail-output-re.md)|Details of the claim.|65.0|
|`claimId`|String|ID of the claim.|65.0|
|`contextId`|String|ID of the context that's associated with the claim.|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|68.0|
|`insurancePolicyId`|String|ID of the insurance policy on which the claim is raised.|65.0|
|`lossDate`|String|Date on which the incident took place.|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|68.0|
|`name`|String|Name of the claim.|65.0|
|`productCode`|String|Product code of the claim product.|65.0|

