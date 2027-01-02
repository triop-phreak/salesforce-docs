---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d803ba4c9eaa86bb56357ff935a44ab09eaf5615d64a5c81638cc75f1fff6dde
title: ConnectApi.ManagedContentPublishInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-publish.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-publish.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb0a8f66f14533b5ea9adbfd8ffcabcb795cbd2afaf3e20a32944c962e98c829
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentPublishInput

Input for publishing content.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contentIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|IDs of content to publish. All variants of the content are published.|Required if `variantIds` isn’t specified|60.0|
|`contextContent​SpaceId`|String|ID of the context workspace. If specified, content from other workspaces is published if it is shared to the specified workspace. If unspecified, the context workspace is derived from the content’s origin workspace. All content in the request should belong to the same origin workspace.|Optional|61.0|
|`description`|String|Description for publish action.|Optional|60.0|
|`includeContent​References`|Boolean|Specifies whether to include content references (`true`) or not (`false`).|Optional|60.0|
|`variantIds`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|IDs of variants to publish. All variants must be from the same content space.|Required if `contentIds` isn’t specified|60.0|

