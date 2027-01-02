---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0b7ddc20666d43f8781eb87c4d7c53d7bc777450865aebf48970b122dbf7a25
title: ConnectApi.UpdateClaimCoverageInputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-update-claim-coverage-input-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-update-claim-coverage-input-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a350fd2075fafe72574b3d5b70a92cf305ef5754161cb4ac8f90accc6c2411a3
products:
  - Insurance
---

# ConnectApi.UpdateClaimCoverageInputRep

Input representation for the update claim coverage action.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.ClaimAdditionalFieldInputRep`>|Additional standard or custom fields to update the record.|Optional|65.0|
|`claimId`|String|ID of the claim.|Required|65.0|
|`coverageId`|String|ID of the coverage within the claim.|Required|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|

