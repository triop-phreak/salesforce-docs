---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aecd2b34e755f68c87338ed077975818374919dea1aa15c9d4f360f7c6fe725
title: ConnectApi.ManagedContentVariantUpdateInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-managed-content-variant-update.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-variant-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6363d785c298c5125c8c413d934a058526c868d1a2e59440f7efbadf4393e7f0
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentVariantUpdateInput

Input representation for replacing a managed content variant.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`apiName`|String|API name of the managed content variant.|Optional|63.0|
|`contentBody`|[`ConnectApi.​ManagedContent​BodyInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-body-input-re.md)|Body of the managed content variant.|Optional|60.0|
|`externalSource`|[`ConnectApi.ManagedContentExternalSourceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-managed-content-external-source.md)|External source of the managed content. Only `AgenticContent` is supported and only for content with no source context yet.|Optional|68.0|
|`title`|String|Title of the managed content variant.|Optional|60.0|
|`urlName`|String|URL name of the managed content variant within the org.|Optional|60.0|

