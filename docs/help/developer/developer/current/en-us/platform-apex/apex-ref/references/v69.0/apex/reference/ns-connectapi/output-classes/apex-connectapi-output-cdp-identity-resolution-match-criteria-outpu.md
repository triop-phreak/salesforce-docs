---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b4c37e808881d5b334f2bdfc16624235d8ad1767d88e9288b281945019db1af
title: ConnectApi.CdpIdentityResolutionMatchCriterionOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-match-criteria-outpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-match-criteria-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b505f6b2acaf78b1bf2af5f45ed64d566fdb354771c8332cb04476961031326f
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionMatchCriterionOutput

Identity resolution ruleset's match rule criterion.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`caseSensitiveMatch`|Boolean|Specifies whether the criterion match is case sensitive (`true`) or not (`false`). Available only when matching is based on the [party identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&type=5).|58.0|
|`entityName`|String|API name of the Data Model Object the match rule applies to.|57.0|
|`fieldName`|String|Name of the field the criterion applies to.|57.0|
|`matchMethodType`|[`ConnectApi.CdpIdentityResolutionMatchMethodType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionmatchmethodtype)|Match method for a match rule criterion. Values are:<ul><li>`Exact`—Exact match.</li><li>`ExactNormalized`—Exact normalized match.</li><li>`Fuzzy`—Fuzzy match with medium precision.</li><li>`FuzzyHigh`—Fuzzy match with high precision.</li><li>`FuzzyLow`—Fuzzy match with low precision.</li></ul>|57.0|
|`partyIdentification​Info`|[`ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfoOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-match-criteria-party-identific.md)|Party Identifier information.|57.0|
|`shouldMatchOnBlank`|Boolean|Specifies whether blank fields can be used for matching (`true`) or not (`false`).|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionMatchRuleOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-match-rule-outpu.md)

