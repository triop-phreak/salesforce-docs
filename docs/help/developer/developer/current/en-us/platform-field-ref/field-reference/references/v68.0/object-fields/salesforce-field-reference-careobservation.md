---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e9744a11fe3e5b40c825b88eb5b0bd796d0d59afe83f7b65cfddb54596c3e6f
title: CareObservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careobservation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careobservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 256c91941c17ff37b569c811600536fbafda5a4af9ed2603828628ae49cfa92e
products:
  - Salesforce Platform
---

# CareObservation

Represents the observed values for care metrics originating from external systems that contain biometric data. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareObservation in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalCode1Id`|Code Set ID|reference| |18| | |
|`AdditionalCode2Id`|Code Set ID|reference| |18| | |
|`BasedOnId`|Based On ID|reference| |18| | |
|`BaselineUnitId`|Unit of Measure ID|reference| |18| | |
|`BaselineValueText`|Baseline Value Text|string| |255| | |
|`BodySiteId`|Code Set Bundle ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`CodeId`|Code Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataAbsentReasonId`|Code Set Bundle ID|reference| |18| | |
|`DerivationSourceId`|Derivation Source ID|reference| |18| | |
|`DeviceId`|Asset ID|reference| |18| | |
|`EffectiveDateTime`|Effective Date and Time|datetime| | | | |
|`EncounterId`|Clinical Encounter ID|reference| |18| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`ExpectedValueId`|Care Metric Target ID|reference| |18| | |
|`HasMetExpectedValue`|Met expected value|boolean| | | | |
|`Id`|Care Observation ID|id| |18| | |
|`IdentifierId`|Identifier ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMonitoredRemotely`|Monitored remotely|boolean| | | | |
|`IsObserved`|Observed|boolean| | | | |
|`IsOutcomePositive`|Outcome positive|boolean| | | | |
|`IssuedDateTime`|Issued Date Time|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerBaselineValue`|Lower Baseline Value|double| | |18|2|
|`MethodId`|Code Set Bundle ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`NumericValue`|Numeric Value|double| | |18|6|
|`ObservationEndTime`|Observation End Time|datetime| | | | |
|`ObservationStartTime`|Observation Start Time|datetime| | | | |
|`ObservationStatus`|Observation Status|picklist| |40| | |
|`ObservedSubjectId`|Account ID|reference| |18| | |
|`ObservedValueCodeId`|Code Set Bundle ID|reference| |18| | |
|`ObservedValueDenominator`|Observed Value Denominator|double| | |6|2|
|`ObservedValueNumerator`|Observed Value Numerator|double| | |6|2|
|`ObservedValueText`|Observed Value Text|string| |255| | |
|`ObservedValueType`|Observed Value Type|picklist| |255| | |
|`ObservedValueUnitId`|Unit of Measure ID|reference| |18| | |
|`ObserverId`|Observer ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartOfId`|Part Of ID|reference| |18| | |
|`PatientSpecimenId`|Code Set Bundle ID|reference| |18| | |
|`ProcessingResult`|Processing Result|picklist| |255| | |
|`RelatedObservationId`|Care Observation ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`UpperBaselineValue`|Upper Baseline Value|double| | |18|2|
|`ValueDenominatorUnitId`|Unit of Measure ID|reference| |18| | |
|`ValueInterpretation`|Value Interpretation|picklist| |40| | |
|`ValueTime`|Value Time|time| | | | |

## CareObservationFeed

Feed tracking for CareObservation.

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

## CareObservationHistory

History for tracked fields of CareObservation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareObservationId`|Care Observation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Observation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CareObservationShare

Sharing for CareObservation.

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

