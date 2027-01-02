---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d17965a99be91ad4f2ddd244c83278977d0662bbfa733424e7cc1f6a9e22fd9
title: ConnectApi.AbstractDirectoryEntrySummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-directory-entry-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-directory-entry-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4f13ec6f804e46059cb0c32406043aaf51de445faa118bf085d056e7aefe9ff
products:
  - Salesforce Platform
---

# ConnectApi.AbstractDirectoryEntrySummary

A directory entry with summary information.

This class is abstract.

Superclass of:

-   [ConnectApi.RepositoryGroupSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-group-summary.md)
-   [ConnectApi.RepositoryUserSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-user-summary.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`domain`|String|Domain of the directory entry.|39.0|
|`email`|String|Email of the directory entry.|39.0|
|`id`|String|ID of the directory entry.|39.0|
|`type`|[`ConnectApi.​ContentHub​DirectoryEntry​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubdirectoryentrytype)|Type of directory entry. Values are:<ul><li>`GroupEntry`</li><li>`UserEntry`</li></ul>|39.0|

