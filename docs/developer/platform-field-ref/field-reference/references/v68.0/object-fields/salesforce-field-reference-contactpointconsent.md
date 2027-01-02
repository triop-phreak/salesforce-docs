---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c4349f7c8264195a80b072e842a9aa448dba8714e20bfb5a676bedc0a8fc7fe
title: ContactPointConsent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactpointconsent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactpointconsent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988176629b0af85b795dde1c5a113fafa24002005247287659e87367ebf37cc5
products:
  - Salesforce Platform
---

# ContactPointConsent

Represents a customer's consent to be contacted via a specific contact point, such as an email address or phone number. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactPointConsent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointconsent.htm) in the *Agentforce Life Sciences Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessBrandId`|Business Brand ID|reference| |18| | |
|`CaptureContactPointType`|Capture Contact Point Type|picklist| |255| | |
|`CaptureDate`|Capture Date|datetime| | | | |
|`CaptureSource`|Capture Source|string| |255| | |
|`ContactPointId`|Contact Point ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataUsePurposeId`|Data Use Purpose ID|reference| |18| | |
|`DoubleConsentCaptureDate`|Double Consent Capture Date|datetime| | | | |
|`EffectiveFrom`|Effective From|datetime| | | | |
|`EffectiveTo`|Effective To|datetime| | | | |
|`Id`|Contact Point Consent ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartyId`|Individual ID|reference| |18| | |
|`PartyRoleId`|Party Role ID|reference| |18| | |
|`PrivacyConsentStatus`|Privacy Consent Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ContactPointConsentHistory

History for tracked fields of ContactPointConsent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactPointConsentId`|Contact Point Consent ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Point Consent History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactPointConsentShare

Sharing for ContactPointConsent.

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

