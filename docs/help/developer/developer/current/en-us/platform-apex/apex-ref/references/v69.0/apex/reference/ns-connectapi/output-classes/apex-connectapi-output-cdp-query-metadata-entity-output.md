---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa62beaa270a5e0afb0a9cfde29b8181a8a85fc201320f7f545c035b48cb8842
title: ConnectApi.CdpQueryMetadataEntityOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cdp-query-metadata-entity-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cdp-query-metadata-entity-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1449380e0fc8108834f9c7ce9fee4ee03a6104a8d14131a8312bbd52c0f42ff
products:
  - Salesforce Platform
---

# ConnectApi.CdpQueryMetadataEntityOutput

Represents a metadata entity.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`category`|String|Category of the metadata entity. Supported values are: <ul><li>`Activation_Audience`</li><li>`CG_Audience`</li><li>`Content`</li><li>`Directory_Table`</li><li>`Engagement`</li><li>`Profile`</li><li>`Related`</li><li>`Segment_Membership`</li><li>`Vector_Embedding`</li></ul>|66.0|
|`displayName`|String|Display name of the entity.|66.0|
|`name`|String|Name of the entity.|66.0|
|`type`|String|Type of metadata entity. Supported values are: <ul><li>`Calculated_Insight`</li><li>`DataLakeObject`</li><li>`DataModelObject`</li></ul>|66.0|

