---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4b0b549fbff5b669a16cc1b987618665f7459558411274c4ef8c00927040d54
title: ConnectApi.CdpAssetReferenceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cdp-asset-reference.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cdp-asset-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe094bdbee01361dc331b6c3a5e741f0bf59c3743c43dbde29ecde7f1e1f4330
products:
  - Salesforce Platform
---

# ConnectApi.CdpAssetReferenceInput

Refernce to the model asset to use for the prediction request.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`id`|String|ID of the asset.|One of `id` or `name` is required.|58.0|
|`name`|String|Name of the asset.|One of `id` or `name` is required.|58.0|
|`namespace`|String|Namespace of the asset. The `default` namespace is used by default.|Optional|58.0|

