---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c906c847c824994ad250e1734574ead989087f8658208b1ba2f5381e0efe7f40
title: AnnualEmssnRdctnTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-annualemssnrdctntarget.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-annualemssnrdctntarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282bd58298b7629e580f067fd4707385935e78f7ef7cfbcd1329555a2f3a1b43
products:
  - Salesforce Platform
---

# AnnualEmssnRdctnTarget

Represents information about the emissions reduction target set by a company for a particular year.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AnnualEmssnRdctnTarget in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionsReductionPercentage`|Emissions Reduction Percentage|percent| | |18|2|
|`EmssnIntensityReductionPct`|Emissions Intensity Reduction Percentage|percent| | |18|2|
|`Id`|Annual Emissions Reduction Target ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Annual Emissions Reduction Target Name|string| |255| | |
|`OtherTargetKpiChangePercentage`|Other Target KPI Change Percentage|percent| | |18|2|
|`OtherTargetKpiInTargetYear`|Other Target KPI in Target Year|double| | |18|2|
|`ParentTargetId`|Emissions Reduction Target ID|reference| |18| | |
|`Scope3GhgCatgTgtEmssnRdctn`|Scope 3 GHG Category Target Emissions Reduction|double| | |18|2|
|`Scope3GhgCatgTgtEmssnRdctnPct`|Scope 3 GHG Category Target Emissions Reduction Percentage|percent| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEmissions`|Target Emissions (tC02e)|double| | |18|2|
|`TargetEmissionsIntensity`|Target Emissions Intensity|double| | |13|3|
|`TargetYear`|Target Year|picklist| |255| | |

## AnnualEmssnRdctnTargetFeed

Feed tracking for AnnualEmssnRdctnTarget.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## AnnualEmssnRdctnTargetHistory

History for tracked fields of AnnualEmssnRdctnTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnualEmssnRdctnTargetId`|Annual Emissions Reduction Target ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Annual Emissions Reduction Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

