---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f731491e7c46a4448a8a94d618edb0072411038c90191495a4ef4fca93ec63c
title: ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-criteria-party-identifica.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-criteria-party-identifica.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 262aca9533060b2b141981796958819fc559905815b9e7cd5f944f22d1d806dd
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo

Input representation for information when party identification is used in an identity resolution ruleset's match rule criterion.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`partyName`|String|Party identification name.|Required if the match rule criterion uses party identification for matching|57.0|
|`partyType`|String|Party identification type.|Optional|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionMatchCriterion](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-criteri.md)

