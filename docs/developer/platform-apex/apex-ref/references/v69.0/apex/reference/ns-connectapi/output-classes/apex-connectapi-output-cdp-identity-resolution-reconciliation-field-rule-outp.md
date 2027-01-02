---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9226584ce22f4d2f8e41a27145e8f2fa1710f8e832df2d2b814db714a74edf1
title: ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-reconciliation-field-rule-outp.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-field-rule-outp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188ec8de91be975446f6f294d66bcc5d1fca184eabf3b1d3f89d52a0c716499b
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput

Identity resolution ruleset's reconciliation rule for a field.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fieldName`|String|The field that this reconciliation rule applies to.|57.0|
|`ruleType`|[`ConnectApi.​CdpIdentityResolution​ReconciliationRuleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionreconciliationruletype)|Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul><li>`LastUpdated`</li><li>`MostFrequent`</li><li>`SourceSequence`</li></ul>|57.0|
|`shouldIgnore​EmptyValue`|Boolean|Specifies whether to ignore an empty value (`true`) or not (`false`).|57.0|
|`sources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​CdpIdentityResolution​ReconciliationSourceOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-source-outpu.md)>|If `ruleType` is `SourceSequence`, a prioritized list of data sources.|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionReconciliationRuleOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-reconciliation-rule-outpu.md)

