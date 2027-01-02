---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd7c21e83fac5681c3b297af5fa50d0a95903e83b39a7839c397a9cd8e3bf60d
title: ConnectApi.FeedEntityIsEditable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-entity-is-editable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-entity-is-editable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b9e0ba38244aedf3d526740112b0c287590cc251f05644386ebf2b326e96eee
products:
  - Salesforce Platform
---

# ConnectApi.FeedEntityIsEditable

Indicates if the context user can edit a feed element or comment.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`areAttachments​EditableByMe`|Boolean|`true` if the context user can add and remove attachments on the feed element or comment, `false` otherwise.|36.0|
|`feedEntityUrl`|String|URL of the feed element or comment.|34.0|
|`isEditableByMe`|Boolean|`true` if the context user can edit the feed element or comment, `false` otherwise.|34.0|

