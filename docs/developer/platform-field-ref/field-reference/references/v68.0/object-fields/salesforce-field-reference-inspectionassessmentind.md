---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 570f8c64f0d090421f1ce4defce88180c19ed4ac313d6769c6d57d05fa3f470e
title: InspectionAssessmentInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspectionassessmentind.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspectionassessmentind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a42a2ebba92ef94befb5ffbd103bc8b80351c9322005f74d718880bfdf9173c
products:
  - Salesforce Platform
---

# InspectionAssessmentInd

Represents the assessment indicators recorded during an inspection. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InspectionAssessmentInd in the *Emergency Response Management Object Reference* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssessmentIndDefinitionId`|Assessment Indicator Definition ID|reference| |18| | |
|`AssessmentTaskId`|Assessment Task ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateTimeFieldResponse`|Date Time Field Response|datetime| | | | |
|`DecimalFieldResponse`|Decimal Field Response|double| | |18|5|
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Inspection Assessment Indicator ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NumberFieldResponse`|Number Field Response|int|9| | | |
|`PercentageFieldResponse`|Percentage Field Response|percent| | |5|2|
|`Result`|Assessment Question Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TextFieldResponse`|Text Field Response|string| |255| | |

## InspectionAssessmentIndFeed

Feed tracking for InspectionAssessmentInd.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## InspectionAssessmentIndHistory

History for tracked fields of InspectionAssessmentInd.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inspection Assessment Indicator History ID|id| |18| | |
|`InspectionAssessmentIndId`|Inspection Assessment Indicator ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

