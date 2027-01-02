---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe328c6af67edc4173c49a40020f54eb2e080412586a51f966a512702cfba2ba
title: MedicationTherapyReview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-medicationtherapyreview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-medicationtherapyreview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 933087933c41684b7524e945873f593492f4c58733dd69d09a309968e4fd0818
products:
  - Salesforce Platform
---

# MedicationTherapyReview

Stores information about a medication therapy review conducted for a patient. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MedicationTherapyReview in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareProgramId`|Care Program ID|reference| |18| | |
|`ConductedById`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Id`|Medication Therapy Review ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPatientInLtrmCareFacility`|Patient in Long Term Care Facility|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`ReviewDueDateTime`|Review Due Date|datetime| | | | |
|`ReviewEndDateTime`|Review End Date|datetime| | | | |
|`ReviewStartDateTime`|Review Start Date|datetime| | | | |
|`ReviewSubtype`|Review Subtype|multipicklist| |4099|0| |
|`ReviewType`|Review Type|picklist| |255| | |
|`SourceSysModifiedDateTime`|Source System Modified Date|datetime| | | | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`Status`|Status|picklist| |255| | |
|`SurrogateDecisionMakerId`|Surrogate Decision Maker ID|reference| |18| | |
|`SurrogateLocationId`|Surrogate Location ID|reference| |18| | |
|`SurrogateType`|Surrogate Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MedicationTherapyReviewFeed

Feed tracking for MedicationTherapyReview.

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

## MedicationTherapyReviewHistory

History for tracked fields of MedicationTherapyReview.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Medication Therapy Review History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MedicationTherapyReviewId`|Medication Therapy Review ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MedicationTherapyReviewShare

Sharing for MedicationTherapyReview.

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

