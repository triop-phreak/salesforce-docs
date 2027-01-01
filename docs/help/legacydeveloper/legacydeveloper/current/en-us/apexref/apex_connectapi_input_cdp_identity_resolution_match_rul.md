---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9362d2b96753bd240930a8e66e96d9a9b5c9637f39aa0be12723a437781819a9
title: ConnectApi.CdpIdentityResolutionMatchRule
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_match_rul.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_rul.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 656399d0e643786ce6fda1b6eb833432cd585a1ec81f5719416a35e693086989
description: Input representation for an identity resolution ruleset’s match rule.
---
# ConnectApi.CdpIdentityResolutionMatchRule

Input representation for an identity resolution ruleset’s match rule.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| criteria | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpIdentityResolution​MatchCriterion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteri.htm "Input representation for an identity resolution ruleset's match rule criterion.")\> | Object and field the match rule applies to and the match method applied. | Required | 57.0 |
| label | String | User friendly name for the identity resolution match rule. | Required | 57.0 |

#### See Also

- [ConnectApi.CdpIdentityResolutionConfigInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_config_inpu.htm "Input representation for creating an identity resolution ruleset.")
- [ConnectApi.CdpIdentityResolutionConfigPatchInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_config_patch_inpu.htm "Input representation for updating an identity resolution ruleset.")