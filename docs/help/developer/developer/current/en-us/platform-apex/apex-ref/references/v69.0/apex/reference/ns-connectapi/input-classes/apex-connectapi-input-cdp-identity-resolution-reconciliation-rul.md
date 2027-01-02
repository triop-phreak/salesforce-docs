---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e290b9d4d8a257e4384044127359c9a5187bb0e97c76b4093ba020b594a8930e
title: ConnectApi.CdpIdentityResolutionReconciliationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee7dfbbdeab290c353611a2ebe39821484c874dfe19c5784d196c5d252253578
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionReconciliationRule

Input representation for an identity resolution ruleset's default reconciliation rule for an object.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`entityName`|String|API name of the Data Model Object the reconciliation rule applies to.|Required|57.0|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationField​Rule`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-field-rul.md)>|Field-specific reconciliation rules that override this default rule for the specified field.|Optional|57.0|
|`ruleType`|[`ConnectApi.​CdpIdentityResolution​ReconciliationRuleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionreconciliationruletype)|Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul><li>`LastUpdated`</li><li>`MostFrequent`</li><li>`SourceSequence`</li></ul>|Required|57.0|
|`shouldIgnore​EmptyValue`|Boolean|Specifies whether to ignore an empty value (`true`) or not (`false`).|Required|57.0|
|`sources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationSource`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-sourc.md)>|If `ruleType` is `SourceSequence`, a list of data sources in priority order.|Required if `ruleType` is `SourceSequence`|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionConfigInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-inpu.md)
-   [ConnectApi.CdpIdentityResolutionConfigPatchInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-config-patch-inpu.md)

