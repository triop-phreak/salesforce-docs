---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cad751a010ec6a5f389f6c0d5720a6008fddae5428a30a8ef8a03e8f67f1047
title: ConversationApiLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-conversationapilog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-conversationapilog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae1ed953a4c9f325dd8b94ae2a5adbd50ab6268d9f17014301551ccdcaa4b28d
products:
  - Salesforce Platform
---

# ConversationApiLog

Logs of an API operation on a specific conversation object done using the Conversation Service API. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConversationApiLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationapilog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|picklist| |255| | |
|`Context`|Context|string| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Conversation Api Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Conversation Api Log Name|string| |255| | |
|`Operation`|Operation|string| |100| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Parameter`|Parameter|string| |4000| | |
|`RequestedById`|User ID|reference| |18| | |
|`RequestedDate`|Requested Date|datetime| | | | |
|`RequestedEntityIdentifier`|Requested Entity Identifier|string| |15| | |
|`RequestedEntityType`|Requested Entity Type|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`StatusHistory`|Status History|string| |4000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ConversationApiLogShare

Sharing for ConversationApiLog.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

