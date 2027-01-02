---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb6e7824d95ab2e81ee7d28faed1601772ee910e950e634ba99833d6d182e9d2
title: MessagingEndUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingenduser.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingenduser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 308892fadd90ad98846b6e49fcf6157eb6f2e79637da7d3d1bdbc84719041fa1
products:
  - Salesforce Platform
---

# MessagingEndUser

Represents a single address—such as a phone number or Facebook page—communicating with a single Messaging channel. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingEndUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingenduser.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AuthenticatedEndUserId`|User ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HasInitialResponseSent`|Has Initial Response Been Sent|boolean| | | | |
|`Id`|Messaging User ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFullyOptedIn`|Opted In|boolean| | | | |
|`IsoCountryCode`|ISO Country Code|string| |2| | |
|`Language`|Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`Locale`|Locale|string| |20| | |
|`MessageType`|Message Type|picklist| |255| | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`MessagingConsentStatus`|Messaging Consent Status|picklist| |255| | |
|`MessagingExternalUserKey`|Messaging External Key|string| |255| | |
|`MessagingPlatformKey`|Messaging Platform Key|string| |255| | |
|`Name`|Messaging User Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProfilePictureUrl`|Profile Picture URL|url| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MessagingEndUserHistory

History for tracked fields of MessagingEndUser.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Messaging User History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MessagingEndUserId`|Messaging User ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MessagingEndUserShare

Sharing for MessagingEndUser.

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

