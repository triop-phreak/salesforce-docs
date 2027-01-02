---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01ae28271eb96e8cb12d23701c7633f28b8f499e8c88d52b3a05a72436ba4ec1
title: ConnectApi.UpdateClaimCoverageInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-update-claim-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-update-claim-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35073dbed7b43b4762b1b11da1eaf2131929473e096e4a1e0bf1123536504122
products:
  - Insurance
---

# ConnectApi.UpdateClaimCoverageInputRepresentation

Input representation for updating a claim coverage.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|Object|Additional fields for the coverage.|Optional|65.0|
|`expenseReserveAmount`|Double|Amount that's reserved to cover potential expenses while handling the claim, such as administrative or legal costs.|Optional|65.0|
|`lossReserveAmount`|Double|Amount that's reserved to cover a potential payment for a loss.|Optional|65.0|

