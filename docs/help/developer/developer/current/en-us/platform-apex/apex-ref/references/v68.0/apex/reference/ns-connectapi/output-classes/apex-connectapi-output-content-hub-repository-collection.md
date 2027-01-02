---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63e6c041750a6502201d45d631a69b6dfdb0b2a501d25aa3cff8dea6f6caf03b
title: ConnectApi.ContentHubRepositoryCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-content-hub-repository-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-repository-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e31b1b29b14a98a5dd876d5aa7f08166218cea1e09647927dc152849cd84bc4
products:
  - Salesforce Platform
---

# ConnectApi.ContentHubRepositoryCollection

A collection of repositories.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`currentPageUrl`|String|URL to the current page of repositories.|39.0|
|`nextPageUrl`|String|URL to the next page of repositories, or `null` if there isn’t a next page.|39.0|
|`previousPageUrl`|String|URL to the previous page of repositories, or `null` if there isn’t a previous page.|39.0|
|`repositories`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​ContentHub​Repository`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-hub-repository.md#connectapicontenthubrepository)>|Collection of repositories.|39.0|

