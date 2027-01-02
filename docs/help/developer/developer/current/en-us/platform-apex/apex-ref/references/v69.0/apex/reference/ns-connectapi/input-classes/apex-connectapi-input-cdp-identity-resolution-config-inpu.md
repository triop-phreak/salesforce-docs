---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25a4ec610f9b0f9ff6a6a74e6ad3e615d8fdad9590aed06867534665fb5e0edc
title: ConnectApi.CdpIdentityResolutionConfigInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-inpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-config-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d50d80c96ec8cf259c842ff2f2dccf0084f174f0eb12bf7129fd183600c4e47
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionConfigInput

Input representation for creating an identity resolution ruleset.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`configurationType`|[`ConnectApi.​CdpIdentityResolution​ConfigurationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionconfigurationtype)|Source object for an identity resolution ruleset. Values are:<ul><li>`Account`</li><li>`Individual`</li></ul>|Required|57.0|
|`description`|String|Description of the identity resolution ruleset.|Optional|57.0|
|`doesRun​Automatically`|Boolean|Specifies whether automatic job run scheduling is enabled for the ruleset (`true`) or not (`false`). If unspecified, defaults to `false`.|Optional|57.0|
|`label`|String|User friendly name of the identity resolution ruleset.|Required|57.0|
|`matchRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​MatchRule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-rul.md)>|List of match rules for the identity resolution ruleset.|Optional|57.0|
|`reconciliationRules`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationRule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.md)>|List of reconciliation rules for the identity resolution ruleset.|Required|57.0|
|`rulesetId`|String|Extended ID of the ruleset used to differentiate between rulesets created for comparison. The ruleset ID must be unique and can't be longer than 4 characters.|Optional|57.0|

