---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ea3068d194b5fe38266424fc25266491af71499b3eda78bd6d5569d0983784c
title: ConnectApi.CdpIdentityResolutionReconciliationRuleOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-reconciliation-rule-outpu.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-rule-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18cfab15bd0ac23974a124da0055328350b30dabf974b973e30b58850f08ca72
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionReconciliationRuleOutput

Identity resolution ruleset’s reconciliation rule for an object.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`entityName`|String|API name of the Data Model Object the reconciliation rule applies to.|57.0|
|`fields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-field-rule-outp.md#connectapicdpidentityresolutionreconciliationfieldruleoutput)>|Field-specific reconciliation rules that override this default rule for the specified field.|57.0|
|`linkDmoName`|String|API name of the unified link object created by the identity resolution process.|57.0|
|`ruleType`|[`ConnectApi.CdpIdentityResolutionReconciliationRuleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicdpidentityresolutionreconciliationruletype)|Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul><li>`LastUpdated`</li><li>`MostFrequent`</li><li>`SourceSequence`</li></ul>|57.0|
|`shouldIgnore​EmptyValue`|Boolean|Specifies whether to ignore an empty value (`true`) or not (`false`).|57.0|
|`sources`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.CdpIdentityResolutionReconciliationSourceOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-identity-resolution-reconciliation-source-outpu.md#connectapicdpidentityresolutionreconciliationsourceoutput)>|If `ruleType` is `SourceSequence`, a list of data sources in priority order.|57.0|
|`unifiedDmoName`|String|API name of the unified data model object created by the identity resolution process.|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cdp-identity-resolution-output.md)

