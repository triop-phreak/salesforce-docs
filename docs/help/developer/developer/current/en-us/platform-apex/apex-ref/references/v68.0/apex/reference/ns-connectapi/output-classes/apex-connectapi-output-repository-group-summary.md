---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 126794e8f1bbfcef25b372c769909c5f691ef7ca03a5cab767db56a3b1b03e78
title: ConnectApi.RepositoryGroupSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-repository-group-summary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-repository-group-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6036d8450ba112547cdf84c66d5b59bba20edc23f0111a15be0c8bdf5d0ff86
products:
  - Salesforce Platform
---

# ConnectApi.RepositoryGroupSummary

A group summary.

Subclass of [ConnectApi.AbstractDirectoryEntrySummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-directory-entry-summary.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`groupType`|[`ConnectApi.​ContentHub​GroupType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicontenthubdirectoryentrytype)|Type of group. Values are:<ul><li>`Everybody`—Group is public to everybody.</li><li>`EverybodyInDomain`—Group is public to everybody in the same domain.</li><li>`Unknown`—Group type is unknown.</li></ul>|39.0|
|`name`|String|Name of the group.|39.0|

**See Also**  


-   [ConnectApi.ExternalFilePermissionInformation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-file-permission-information.md)

