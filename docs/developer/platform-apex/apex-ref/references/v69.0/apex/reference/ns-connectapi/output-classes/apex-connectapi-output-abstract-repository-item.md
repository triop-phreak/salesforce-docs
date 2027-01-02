---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 193844a9eccb50066ff884ed0393940f99263106c7a4593c79cfc925365af6a2
title: ConnectApi.AbstractRepositoryItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-repository-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ccd89c754a0956507d45aa9356c4779ef13f38fbfc49ad9fe8088ad1f1a55c7
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRepositoryItem

A repository item.

This class is abstract.

Superclass of:

-   [ConnectApi.AbstractRepositoryFile](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-file.md)
-   [ConnectApi.AbstractRepositoryFolder](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-repository-folder.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`createdBy`|String|Name of the user who created the item.|39.0|
|`createdDate`|Datetime|Date the item was created.|39.0|
|`description`|String|Description of the Item.|39.0|
|`id`|String|ID of the item.|39.0|
|`itemTypeUrl`|String|URL to the item type information.|39.0|
|`modifiedBy`|String|Name of the user who last modified the item.|39.0|
|`modifiedDate`|Datetime|Date the item was last modified.|39.0|
|`motif`|[`ConnectApi.​Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md#connectapimotif)|Motif of the item.|39.0|
|`name`|String|Name of the item.|39.0|
|`repository`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md#connectapireference)|Item external repository.|39.0|
|`type`|String|Item type, `file` or `folder`.|39.0|
|`url`|String|The URL to the item.|39.0|

