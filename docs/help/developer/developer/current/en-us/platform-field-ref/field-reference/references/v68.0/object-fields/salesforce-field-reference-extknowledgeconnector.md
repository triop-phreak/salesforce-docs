---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee3b4324b8f90e52c7531b2feb4f6b17e4bccd990f767dca55b7a56bc7821ef1
title: ExtKnowledgeConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-extknowledgeconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-extknowledgeconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31f643e3ddac21b2aa7241cfef4cc8bf9f3261ab0f8a15df65035e817c1f8e07
products:
  - Salesforce Platform
---

# ExtKnowledgeConnector

Represents a connector to a third-party knowledge source for Unified Knowledge. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExtKnowledgeConnector](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_extknowledgeconnector.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|External Knowledge Connector ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastSyncDate`|Last Sync Date|datetime| | | | |
|`LastSyncStatus`|Last Sync Status|picklist| |255| | |
|`Name`|Source Name|string| |255| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartnerConnectorIdentifier`|Partner Connector Identifier|string| |255| | |
|`ShouldOpenInSource`|Open articles in their original source|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ExtKnowledgeConnectorShare

Sharing for ExtKnowledgeConnector.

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

