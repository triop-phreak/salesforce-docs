---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e701fb56f70ffc4cea6ac6340c61659a6a0370e246183346ed8b61961afca453
title: CareRegisteredDevice
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careregistereddevice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careregistereddevice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36d2f8ab46de6b4df63f8515ac136849b3b6f9224200299d843b4e228ac45db7
products:
  - Salesforce Platform
---

# CareRegisteredDevice

Represents a device or device registration information for a patient or a care program enrollee. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareRegisteredDevice in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeviceId`|Asset ID|reference| |18| | |
|`DeviceTypeId`|Code Set ID|reference| |18| | |
|`Id`|Care Registered Device ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Care Registered Device Name|string| |255| | |
|`NameType`|Name Type|multipicklist| |4099|0| |
|`PatientId`|Account ID|reference| |18| | |
|`RegistrationDate`|Registration Date|datetime| | | | |
|`SafetyInformation`|Safety Information|textarea| |255| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SupportContactDetail`|Support Contact Details|textarea| |2000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UniqueDeviceId1`|Unique Device ID 1|string| |60| | |
|`UniqueDeviceId1Issuer`|Unique Device ID 1 Issuer|url| |1000| | |
|`UniqueDeviceId2`|Unique Device ID 2|string| |60| | |
|`UniqueDeviceId2Issuer`|Unique Device ID 2 Issuer|url| |1000| | |
|`UniqueDeviceId3`|Unique Device ID 3|string| |60| | |
|`UniqueDeviceId3Issuer`|Unique Device ID 3 Issuer|url| |1000| | |

## CareRegisteredDeviceFeed

Feed tracking for CareRegisteredDevice.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## CareRegisteredDeviceHistory

History for tracked fields of CareRegisteredDevice.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRegisteredDeviceId`|Care Registered Device ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Registered Device History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

