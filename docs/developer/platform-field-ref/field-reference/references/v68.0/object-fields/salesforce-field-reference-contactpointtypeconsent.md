---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d285be1d403d7ab2d4638c268b573bb21e6434d78db6021cc32eff27c6d6d21
title: ContactPointTypeConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactpointtypeconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactpointtypeconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50739fe1aa35659e06228290784f553cc5a8432fbb49ee985f114f89a244308d
products:
  - Salesforce Platform
---

# ContactPointTypeConsent

Represents consent for a contact point type, such as email or phone. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactPointTypeConsent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointtypeconsent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessBrandId`|Business Brand ID|reference| |18| | |
|`CaptureContactPointType`|Capture Contact Point Type|picklist| |255| | |
|`CaptureDate`|Capture Date|datetime| | | | |
|`CaptureSource`|Capture Source|string| |255| | |
|`ContactPointType`|Contact Point Type ID|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataUsePurposeId`|Data Use Purpose ID|reference| |18| | |
|`DoubleConsentCaptureDate`|Double Consent Capture Date|datetime| | | | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`EngagementChannelTypeId`|Engagement Channel Type ID|reference| |18| | |
|`Id`|Contact Point Type Consent ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartyId`|Party ID|reference| |18| | |
|`PartyRoleId`|Party Role ID|reference| |18| | |
|`PrivacyConsentStatus`|Privacy Consent Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ContactPointTypeConsentHistory

History for tracked fields of ContactPointTypeConsent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactPointTypeConsentId`|Contact Point Type Consent ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Point Type Consent History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactPointTypeConsentShare

Sharing for ContactPointTypeConsent.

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

