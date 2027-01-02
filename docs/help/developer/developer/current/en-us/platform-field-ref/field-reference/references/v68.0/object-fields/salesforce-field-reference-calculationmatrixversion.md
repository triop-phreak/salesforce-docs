---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67795dd2c4a8c0bd229f2e86021e3c0b924544572d0bf8d94319f28524f63c68
title: CalculationMatrixVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calculationmatrixversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calculationmatrixversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648bbe4e23742200f7d5ba9cf1be44c37746a746ec6c3a55e6465668ae8e6b3b
products:
  - Salesforce Platform
---

# CalculationMatrixVersion

Defines a version of a Decision Matrix. The label for this object is Decision Matrix Version. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CalculationMatrixVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calculationmatrixversion.htm) in the *Lookup Tables Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |80| | |
|`CalculationMatrixId`|Decision Matrix ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DecisionMatrixDefinitionVerId`|Decision Matrix Definition Version ID|reference| |18| | |
|`DscnModelNoteExportStatus`|Decision Model and Notation Export Status|picklist| |255| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`GroupKey`|Group Key|string| |255| | |
|`GroupKeyValue`|Group Key Value|string| |255| | |
|`Id`|Decision Matrix Version ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LoadProcessStatus`|Load Process Status|picklist| |255| | |
|`MatrixType`|Matrix Type|string| |255| | |
|`Name`|Name|string| |255| | |
|`Namespace`|Namespace|string| |255| | |
|`Rank`|Rank|int|9| | | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`SubGroupKey`|Sub Group Key|string| |255| | |
|`SubGroupKeyValue`|Sub Group Key Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|int|9| | | |

## CalculationMatrixVersionFeed

Feed tracking for CalculationMatrixVersion.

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

## CalculationMatrixVersionHistory

History for tracked fields of CalculationMatrixVersion.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CalculationMatrixVersionId`|Decision Matrix Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Calculation Matrix Version History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

