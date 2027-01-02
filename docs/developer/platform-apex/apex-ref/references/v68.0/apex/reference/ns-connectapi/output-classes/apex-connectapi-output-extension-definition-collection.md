---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9d6377e211e6a699a461b80e82628197286336e78cb2f31c0460516d476eb6
title: ConnectApi.ExtensionDefinitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-extension-definition-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-extension-definition-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4d8dfbb87be2b9638ab99eee5a62cbd49bd628df162f229e9c5147adf33a6f5
products:
  - Salesforce Platform
---

# ConnectApi.ExtensionDefinitions

A collection of extension definitions.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageToken`|String|Token identifying the current page.|40.0|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|40.0|
|`extension​Definitions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ExtensionDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-extension-definition.md#connectapiextensiondefinition)>|Collection of extension definitions.|40.0|
|`nextPageToken`|String|Token identifying the next page, or `null` if there isn’t a next page.|40.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|40.0|
|`total`|Integer|Total number of extensions returned.|40.0|

