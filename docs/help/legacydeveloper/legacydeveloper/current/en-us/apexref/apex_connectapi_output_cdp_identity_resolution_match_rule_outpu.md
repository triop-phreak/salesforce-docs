---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d6c1b6fcc0b16d9bf59720cba8284bcaecc0c528da6ea63e4e0e59a3b153db2e
title: ConnectApi.CdpIdentityResolutionMatchRuleOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_match_rule_outpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_rule_outpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb9570697a1151d60d0c8447c25b579e4387301bb7da92cf0284d766c64b8156
description: Identity resolution ruleset’s match rule.
---
# ConnectApi.CdpIdentityResolutionMatchRuleOutput

Identity resolution ruleset’s match rule.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| criteria | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CdpIdentityResolution​MatchCriterionOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_criteria_outpu.htm "Identity resolution ruleset's match rule criterion.")\> | Object and field the match rule applies to and the match method applied. | 57.0 |
| label | String | User friendly name for the identity resolution match rule. | 57.0 |

#### See Also

- [ConnectApi.CdpIdentityResolutionOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_output.htm "Identity resolution ruleset.")