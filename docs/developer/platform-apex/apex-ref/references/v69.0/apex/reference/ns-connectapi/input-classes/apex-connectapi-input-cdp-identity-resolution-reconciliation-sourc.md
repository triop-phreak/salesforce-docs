---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e249b3dffd4b375aa9ff21af752c59335307c0d711d2ff78c9e849940eb20a96
title: ConnectApi.CdpIdentityResolutionReconciliationSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-sourc.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-identity-resolution-reconciliation-sourc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee1c8bb3c933f947e3b6bac9ce66ef2a4020c42b08a34edaa9f471a89e68b81e
products:
  - Salesforce Platform
---

# ConnectApi.CdpIdentityResolutionReconciliationSource

Input representation for an identity resolution default reconciliation rule or field-specific rule using the `SourceSequence` match method.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`name`|String|If the `ruleType` for a reconciliation rule is `SourceSequence`, API name of a source Data Lake Object.|Required if `ruleType` is `SourceSequence`|57.0|

**See Also**  


-   [ConnectApi.CdpIdentityResolutionReconciliationRule](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-rul.md)
-   [ConnectApi.CdpIdentityResolutionReconciliationFieldRule](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-cdp-identity-resolution-reconciliation-field-rul.md)

