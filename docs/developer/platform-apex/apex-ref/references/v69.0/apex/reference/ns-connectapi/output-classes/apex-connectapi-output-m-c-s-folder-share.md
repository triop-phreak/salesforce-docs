---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8e4ca993b2034b7510178e88b4f48d008ec4915f9b0484005b22823c5360e74
title: ConnectApi.MCSFolderShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-m-c-s-folder-share.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-m-c-s-folder-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5412b153be3fefd5bfcffdc84eb566ef646b5fa738dc3ef6d0b5ace1f3066c38
products:
  - Salesforce Platform
---

# ConnectApi.MCSFolderShare

Target that a managed content space folder is shared with.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`canUserUnshare`|Boolean|Specifies whether the user has permission to unshare with the target space (`true`) or not (`false`). Content Manager or higher role in the target workspace has permission to unshare.|63.0|
|`shareStatus`|[`ConnectApi.​MCSFolderShare​Status`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimcsfoldersharestatus)|Status of sharing a managed content space folder. Values are:<ul><li>`PendingShare`</li><li>`PendingUnshare`</li><li>`Shared`</li></ul>|63.0|
|`targetId`|String|ID of the share target.|63.0|
|`targetLabel`|String|Label of the share target.|63.0|

**See Also**  


-   [ConnectApi.MCSFolderShareCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-m-c-s-folder-share-collection.md)

