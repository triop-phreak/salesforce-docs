---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1668ed1ae4967f993c3194b9b3794aa52d8f0da0f3f428d1491cfa98b1f6e572
title: ConnectApi.DirectMessageCapabilityInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-direct-message-capability.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-direct-message-capability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e9031ad3181e840bb20c1beb6e3f0232110ce9876ac85994bcfce94977a7aac
products:
  - Salesforce Platform
---

# ConnectApi.DirectMessageCapabilityInput

Create or update the members of a direct message.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`membersToAdd`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of user IDs for members to include in the direct message.|Required when creating a direct message (POST)<br/>Optional when updating a direct message (PATCH)|39.0|
|`membersToRemove`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|List of user IDs for members to remove from the direct message.|Optional when updating a direct message (PATCH)<br/>Not supported when creating a direct message (POST)|40.0|
|`subject`|String|Subject of the direct message.|Optional when creating a direct message (POST)<br/>Not supported when updating a direct message (PATCH)|39.0|

**See Also**  


-   [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-feed-element-capabilities.md)

