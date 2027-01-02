---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 846e30b556ad0f947d5e809f96227ab714b7a0d184e2e1a14278e8183fad9785
title: ConnectApi.ManagedContentUnpublishInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-unpublish.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-unpublish.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd5876ecac5f61e31aabd8538a9fbb564033ac816d27d5fe0588471b31234af
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentUnpublishInput

Input for unpublishing content.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contentIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|IDs of content to unpublish. All variants of the content are unpublished.|Required if `variantIds` isn’t specified|60.0|
|`contextContent​SpaceId`|String|ID of the context workspace. If specified, content from other workspaces is unpublished if it is shared to the specified workspace. If unspecified, the context workspace is derived from the content’s origin workspace. All content in the request should belong to the same origin workspace.|Optional|61.0|
|`description`|String|Description for unpublish action.|Optional|60.0|
|`variantIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|IDs of variants to unpublish. All variants must be from the same content space.|Required if `contentIds` isn’t specified|60.0|

