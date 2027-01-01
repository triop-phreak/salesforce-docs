---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b17ff90842f880f7fe8e01b71bcd19c9c0b0f17cfe79f14b1197e178339708d0
title: ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteria_party_identification_inf.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteria_party_identification_inf.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fffa8ef0660df4fca1aa88d66efc70aed9f4b7c777c49dc5e7b641396da5bc4c
description: Input representation for information when party identification is used in an identity resolution ruleset's match rule criterion.
---
# ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo

Input representation for information when party identification is used in an identity resolution ruleset's match rule criterion.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| partyName | String | Party identification name. | Required if the match rule criterion uses party identification for matching | 57.0 |
| partyType | String | Party identification type. | Optional | 57.0 |

#### See Also

- [ConnectApi.CdpIdentityResolutionMatchCriterion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteri.htm "Input representation for an identity resolution ruleset's match rule criterion.")