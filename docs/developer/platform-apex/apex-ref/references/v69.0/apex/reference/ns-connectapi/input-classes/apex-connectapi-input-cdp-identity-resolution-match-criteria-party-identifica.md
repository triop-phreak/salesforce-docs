---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d2bbd7e79eefc2b2d9dd531b2b00ab530e380cbc8ce27f27e33a686930447b
title: ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-criteria-party-identifica.md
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

