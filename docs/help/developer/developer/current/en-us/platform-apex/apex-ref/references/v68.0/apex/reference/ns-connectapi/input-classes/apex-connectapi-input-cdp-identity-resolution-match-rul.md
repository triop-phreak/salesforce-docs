---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d02ad12b4a8930b2768e198c3db1c803047ba3b0a3f1ccaeff9ef89c2e960018
title: ConnectApi.CdpIdentityResolutionMatchRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-match-rul.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-rul.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b5218be298c89f9d641b96ac20a6b81dc37aee76fd5d5e5065a883665169777
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionMatchRule

Input representation for an identity resolution ruleset’s match rule.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`criteria`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​MatchCriterion`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-match-criteri.md)>|Object and field the match rule applies to and the match method applied.|Required|57.0|
|`label`|String|User friendly name for the identity resolution match rule.|Required|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionConfigInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-inpu.md)
-   [ConnectApi.CdpIdentityResolutionConfigPatchInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-patch-inpu.md)

