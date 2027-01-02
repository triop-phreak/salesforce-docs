---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a88a5cc6f62faa7426ac8f141f5811fb3de60a71437d7e88af67aecccd203ef7
title: ConnectApi.AssociatedActionsCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-associated-actions-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-associated-actions-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0277951995f3b087281306a7cb969316cc678d012299069c2607a2470c2721e4
products:
  - Salesforce Platform
---

# ConnectApi.AssociatedActionsCapability

If a feed element has this capability, it has platform actions associated with it.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`platformAction​Groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​PlatformActionGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-platform-action-group.md#connectapiplatformactiongroup)>|The platform action groups associated with a feed element. Platform action groups are returned in the order specified in the `ConnectApi.AssociatedActions​CapabilityInput` class.|33.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-feed-element-capabilities.md)

