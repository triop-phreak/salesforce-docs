---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a91640b176454b2ebcce4b1d932d663ed666950ff200ab148da600d331273a1f
title: ConnectApi.ManagedContentVersionCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-managed-content-version-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-version-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dde42bd0f9f0b373a13a84455ff7cc6eb94dcfb77830d5a0d407b453255fafb
products:
  - Salesforce Platform
---

# ConnectApi.ManagedContentVersionCollection

Collection of managed content versions.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|47.0|
|`items`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ManagedContent​Version`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-version.md)>|List of managed content versions.|47.0|
|`managedContent​Types`|[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md)\<String, [`ConnectApi.​ManagedContentType`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-managed-content-type.md)>|Map of managed content types.|47.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|47.0|
|`total`|Integer|Total number of managed content versions.|47.0|
|`totalTypes`|Integer|Total number of managed content types.|47.0|

