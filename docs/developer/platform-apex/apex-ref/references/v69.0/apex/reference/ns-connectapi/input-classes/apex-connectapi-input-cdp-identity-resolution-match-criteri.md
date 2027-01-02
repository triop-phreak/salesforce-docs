---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a114fa5a21a554b7e1e3bbf0232a8ce23383c72ab999eae750de6d3162c0a4f
title: ConnectApi.CdpIdentityResolutionMatchCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-criteri.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-criteri.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50c81aae23273686b258e1d8af935d8db95e987c3b13b135967ea97411d5dbde
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionMatchCriterion

Input representation for an identity resolution ruleset's match rule criterion.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`caseSensitiveMatch`|Boolean|Specifies whether the criterion match is case sensitive (`true`) or not (`false`). Available only when matching is based on the [party identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&type=5).|Optional|58.0|
|`entityName`|String|API name of the Data Model Object the match rule applies to.|Required|57.0|
|`fieldName`|String|Name of the field the criterion applies to.|Required|57.0|
|`matchMethodType`|[`ConnectApi.CdpIdentityResolutionMatchMethodType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionmatchmethodtype)|Match method for a match rule criterion. Values are:<ul><li>`Exact`—Exact match.</li><li>`ExactNormalized`—Exact normalized match.</li><li>`Fuzzy`—Fuzzy match with medium precision.</li><li>`FuzzyHigh`—Fuzzy match with high precision.</li><li>`FuzzyLow`—Fuzzy match with low precision.</li></ul>|Required|57.0|
|`partyIdentification​Info`|[`ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-criteria-party-identifica.md)|Party Identifier information.|Optional|57.0|
|`shouldMatch​OnBlank`|Boolean|Specifies whether blank fields can be used for matching (`true`) or not (`false`).|Required|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionMatchRule](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-rul.md)

