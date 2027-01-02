---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50312d6abf5b6d214da363e2504fdbcd943ae0481d89e4ff3483c3018e546177
title: EmploymentOffer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-employmentoffer.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-employmentoffer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 230828ca84a6484cc798bda4d50410a661683c8f451c461a9d7939b57dd43dce
products:
  - Salesforce Platform
---

# EmploymentOffer

Represents an employment offer for a selected candidate. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EmploymentOffer in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptanceDate`|Acceptance Date|date| | | | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EmployeeId`|Employee ID|reference| |18| | |
|`ExpectedHireDate`|Expected Hire Date|date| | | | |
|`ExpectedStartDate`|Expected Start Date|date| | | | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`Id`|Employment Offer ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionId`|Job Position ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Location Latitude|double| | |18|15|
|`Location`|Location|location|0|0|0|0|
|`Longitude`|Location Longitude|double| | |18|15|
|`ManagerId`|Manager ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OfferDateTime`|Offer Date Time|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PayLevelId`|Pay Level ID|reference| |18| | |
|`PayOffer`|Pay Offer|currency| | |18|0|
|`RecipientId`|Recipient ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |

## EmploymentOfferHistory

History for tracked fields of EmploymentOffer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EmploymentOfferId`|Employment Offer ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Employment Offer History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EmploymentOfferShare

Sharing for EmploymentOffer.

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

