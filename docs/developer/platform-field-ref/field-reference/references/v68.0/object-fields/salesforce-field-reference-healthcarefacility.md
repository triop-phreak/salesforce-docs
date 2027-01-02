---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0adcd7b4f3aa1dc629253a8453fdb3b514206e9aa8a11263e7235ccd048c0ab3
title: HealthcareFacility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-healthcarefacility.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-healthcarefacility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960c2022b50842b95d8c0228b22211354ebc7b6843cef05d2e5dbe19b50d0404
products:
  - Salesforce Platform
---

# HealthcareFacility

Represents a healthcare facility and all its related details. These details may be physical, functional, geographic, or business details.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HealthcareFacility in the *Agentforce Health Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AvailabilityExceptions`|Availability Exceptions|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`FacilityTypeId`|Code Set Bundle ID|reference| |18| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Healthcare Facility ID|id| |18| | |
|`IsAlwaysOpen`|Always open|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicensedBedCount`|Licensed Bed Count|int|9| | | |
|`LocationId`|Location ID|reference| |18| | |
|`LocationType`|Location Type|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`ParentHealthcareFacilityId`|Healthcare Facility ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## HealthcareFacilityFeed

Feed tracking for HealthcareFacility.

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

## HealthcareFacilityHistory

History for tracked fields of HealthcareFacility.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HealthcareFacilityId`|Healthcare Facility ID|reference| |18| | |
|`Id`|Healthcare Facility History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

