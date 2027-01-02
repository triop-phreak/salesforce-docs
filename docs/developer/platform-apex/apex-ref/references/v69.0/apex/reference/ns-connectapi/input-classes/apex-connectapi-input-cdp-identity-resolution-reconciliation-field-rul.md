---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ff34d5182c6cc78a55b8872601b1160f9aadd58c5819ca0f934fa88c2c94275
title: ConnectApi.CdpIdentityResolutionReconciliationFieldRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-field-rul.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-field-rul.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec99ad22f130282574f60158c0407ea9caa2c1cc4a47ae6a4da94e119e72773f
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionReconciliationFieldRule

Input representation for an identity resolution ruleset's reconciliation rule for a field.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`fieldName`|String|The field that this reconciliation rule applies to.|Required|57.0|
|`ruleType`|[`ConnectApi.​CdpIdentityResolution​ReconciliationRuleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionreconciliationruletype)|Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul><li>`LastUpdated`</li><li>`MostFrequent`</li><li>`SourceSequence`</li></ul>|Required|57.0|
|`shouldIgnore​EmptyValue`|Boolean|Specifies whether to ignore an empty value (`true`) or not (`false`).|Required|57.0|
|`sources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationSource`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-sourc.md)>|If `ruleType` is `SourceSequence`, a prioritized list of data sources.|Required if `ruleType` is `SourceSequence`|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionReconciliationRule](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.md)

