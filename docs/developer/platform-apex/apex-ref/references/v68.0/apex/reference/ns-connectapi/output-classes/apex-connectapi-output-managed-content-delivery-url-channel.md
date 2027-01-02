---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f631c2304c1c172d97c8bffc09e4b970cb9b2a1b33fae230b02d573b5cb7a5d5
title: ConnectApi.ManagedContentDeliveryUrlChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-url-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-url-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a34a2093e1e0dadebf917dda95f56b6260cad0c695e3474ca29e547315692f0f
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryUrlChannel

A delivery channel and the absolute public delivery URL it produces for a media content item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelId`|String|ID of the delivery channel that produces the URL.|68.0|
|`channelName`|String|Display name of the delivery channel that produces the URL.|68.0|
|`channelType`|[`ConnectApi.ConnectManagedContentChannelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectmanagedcontentchanneltype)|Type of delivery channel that produces the URL.|68.0|
|`url`|String|Publicly-resolvable absolute delivery URL of the media (image) content for the channel.|68.0|

**See Also**  


-   [ConnectApi.ManagedContentVariant](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-managed-content-variant.md)

