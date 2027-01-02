---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac2a693dfe9e1f7cc0d65eb328073e419c74c1492e98eba646630c80339df38c
title: DigitalPass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-digitalpass.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-digitalpass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9296e73e544de917f3d4630b289c28e21740ed04fc6c992694ec1abe77ea8ccf
products:
  - Salesforce Platform
---

# DigitalPass

Represents a user-facing representation generated from a digital pass template. It contains specific, relevant data, such as a membership number or voucher details, making each pass unique to the user. This pass can be optionally stored in a mobile or digital wallet. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DigitalPass in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DigitalPassTemplateId`|Digital Pass Template ID|reference| |18| | |
|`ExpiryDate`|Expiry Date|datetime| | | | |
|`ExternalUniqueIdentifier`|External Unique Identifier|string| |255| | |
|`Id`|Digital Pass ID|id| |18| | |
|`InputPayload`|Input Payload|textarea| |131072| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSyncDate`|Last Sync Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartyId`|Party ID|reference| |18| | |
|`SourceRecordReferenceId`|Source Record Reference ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SyncErrorMessage`|Sync Error Message|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DigitalPassHistory

History for tracked fields of DigitalPass.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DigitalPassId`|Digital Pass ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Digital Pass History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DigitalPassShare

Sharing for DigitalPass.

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

