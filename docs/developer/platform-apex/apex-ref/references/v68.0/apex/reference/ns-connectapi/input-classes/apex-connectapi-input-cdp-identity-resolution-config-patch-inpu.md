---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4edc1a2ffcb8069af6f30c8a8f235a8d5d6f398dbc9fb4cc489abfd1c4df397a
title: ConnectApi.CdpIdentityResolutionConfigPatchInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-patch-inpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-config-patch-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6362a572674d7916f16a7f5a8dd06cfddd26dfae40a8c4c844671eb61689fc28
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionConfigPatchInput

Input representation for updating an identity resolution ruleset.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`description`|String|Description of the identity resolution ruleset.|Optional|57.0|
|`doesRun​Automatically`|Boolean|Specifies whether automatic job run scheduling is enabled for the ruleset (`true`) or not (`false`). If unspecified, defaults to `false`.|Optional|57.0|
|`label`|String|User friendly name of the identity resolution ruleset.|Required|57.0|
|`matchRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​MatchRule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-rul.md)>|List of match rules for the identity resolution ruleset.|Optional|57.0|
|`reconciliationRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationRule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.md)>|List of reconciliation rules for the identity resolution ruleset.|Required|57.0|

