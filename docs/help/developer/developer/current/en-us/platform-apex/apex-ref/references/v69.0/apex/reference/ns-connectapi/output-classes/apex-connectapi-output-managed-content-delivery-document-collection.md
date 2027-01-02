---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2622f54eafcc080a6a6c2b1cac023d6a216205af7da6c559711c77f77d68fad3
title: ConnectApi.ManagedContentDeliveryDocumentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-delivery-document-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-document-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72e9a5685a8f4c743c235962fd5882656b559a01f0a3a3444c9f21f7536c3bca
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentDeliveryDocumentCollection

Managed content delivery document collection.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`channelInfo`|[`ConnectApi.​ManagedContent​ChannelSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-channel-summary.md)|Information about the managed content channel.|55.0–61.0|
|`channelSummary`|[`ConnectApi.​ManagedContent​DeliveryChannel​SummaryRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-delivery-channel-summary.md)|Summary information about the managed content delivery channel.|62.0|
|`contents`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractManaged​ContentDelivery​Document`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-delivery-document.md)>|List of managed content delivery documents.|55.0|
|`currentPageUrl`|String|URL to the current page of managed content records.|55.0|
|`nextPageUrl`|String|URL to the next page of managed content records.|55.0|
|`previousPageUrl`|String|URL to the previous page of managed content records.|55.0|
|`references`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​AbstractManaged​ContentReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-reference.md)>|Map of references with `contentKey` as the key.|55.0|
|`referencesList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AbstractManaged​ContentReference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-managed-content-reference.md)>|List of references.|55.0|

