---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 152f7cc57a3bbbfc594c024870ff01dc404c38cc8794233042cd962d3d48fe6f
title: CareObservationComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careobservationcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careobservationcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2c351d392682ca6f93f521ba4be96cb657c10ee71bc64197f8c8cde548629d7
products:
  - Salesforce Platform
---

# CareObservationComponent

Represents information about a component of a care observation. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareObservationComponent in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BaselineUnitId`|Unit of Measure ID|reference| |18| | |
|`BaselineValueText`|Baseline Value Text|string| |255| | |
|`CareObservationId`|Care Observation ID|reference| |18| | |
|`ComponentTypeCodeId`|Code Set Bundle ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataAbsentReasonId`|Code Set Bundle ID|reference| |18| | |
|`Id`|Care Observation Component ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsObserved`|Observed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LowerBaselineValue`|Lower Baseline Value|double| | |18|0|
|`MissingDataReason`|Missing Data Reason|string| |255| | |
|`Name`|Name|string| |255| | |
|`NumericValue`|Numeric Value|double| | |18|6|
|`ObservationEndDateTime`|Observation End Time|datetime| | | | |
|`ObservationStartDateTime`|Observation Start Time|datetime| | | | |
|`ObservedValueCodeId`|Code Set Bundle ID|reference| |18| | |
|`ObservedValueDenominator`|Observed Value Denominator|double| | |6|2|
|`ObservedValueNumerator`|Observed Value Numerator|double| | |6|2|
|`ObservedValueText`|Observed Value Text|string| |255| | |
|`ObservedValueUnitId`|Unit of Measure ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpperBaselineValue`|Upper Baseline Value|double| | |18|0|
|`ValueDenominatorUnitId`|Unit of Measure ID|reference| |18| | |
|`ValueInterpretation`|Value Interpretation|picklist| |40| | |
|`ValueTime`|Value Time|time| | | | |
|`ValueType`|Value Type|picklist| |255| | |

## CareObservationComponentFeed

Feed tracking for CareObservationComponent.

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

## CareObservationComponentHistory

History for tracked fields of CareObservationComponent.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareObservationComponentId`|Care Observation Component ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Observation Component History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

