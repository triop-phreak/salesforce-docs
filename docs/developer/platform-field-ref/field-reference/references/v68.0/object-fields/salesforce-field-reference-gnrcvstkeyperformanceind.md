---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee8899e8cc76103da7c259215b481f270cb110c3e4546aa78416e9ec88ce1f1
title: GnrcVstKeyPerformanceInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-gnrcvstkeyperformanceind.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-gnrcvstkeyperformanceind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a5e9b8c4557d556d3275c6d34fa8d9562c1ea0575ba5db5822d15ad3d22eaca
products:
  - Salesforce Platform
---

# GnrcVstKeyPerformanceInd

Represents the key performance indicators that can be recorded while performing a task during a visit. You can compare the expected and actual metric values with the key performance indicator records.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GnrcVstKeyPerformanceInd in the *Automotive Cloud Developer Guide*, *Manufacturing Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualBooleanValue`|Actual Boolean Value|picklist| |255| | |
|`ActualDateTimeValue`|Actual Date Time Value|datetime| | | | |
|`ActualDecimalValue`|Actual Decimal Value|double| | |18|0|
|`ActualIntegerValue`|Actual Integer Value|int|9| | | |
|`ActualStringValue`|Actual String Value|textarea| |1000| | |
|`AssessmentIndDefinitionId`|Assessment Indicator Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefinitionReferenceId`|Definition Reference ID|reference| |18| | |
|`ExpectedBooleanValue`|Expected Boolean Value|picklist| |255| | |
|`ExpectedDateTimeValue`|Expected Date Time Value|datetime| | | | |
|`ExpectedDecimalValue`|Expected Decimal Value|double| | |18|0|
|`ExpectedIntegerValue`|Expected Integer Value|int|9| | | |
|`ExpectedStringValue`|Expected String Value|textarea| |1000| | |
|`Id`|Generic Visit Key Performance Indicator ID|id| |18| | |
|`IsDefinition`|Is Definition|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SequenceNumber`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasure`|Unit Of Measure|picklist| |40| | |
|`VisitTaskContextId`|Generic Visit Task Context ID|reference| |18| | |

## GnrcVstKeyPerformanceIndFeed

Feed tracking for GnrcVstKeyPerformanceInd.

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

## GnrcVstKeyPerformanceIndHistory

History for tracked fields of GnrcVstKeyPerformanceInd.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GnrcVstKeyPerformanceIndId`|Generic Visit Key Performance Indicator ID|reference| |18| | |
|`Id`|Generic Visit Key Performance Indicator History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

