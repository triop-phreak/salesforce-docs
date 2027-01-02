---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d7fb6eb4c258e3212e7096b37a272071cc5a04640d4a16aa665d1203c78e444
title: EmssnReductionTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emssnreductiontarget.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emssnreductiontarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a21391611d716d08a51ba41b8aa6e44802e2bd44f7693d408ff9b12890b46ab
products:
  - Salesforce Platform
---

# EmssnReductionTarget

Represents information about the science-based or non-science-based target set by a company to fulfill its emissions reduction commitment. This target indicates the company’s emissions reduction goal. A company’s emissions reduction goal could be to reduce carbon emissions or increase renewable energy for reaching a target metric tonnes of CO2e (tCO2e) within a specific timeframe.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EmssnReductionTarget in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AbsoluteContractionPercentage`|Absolute Contraction Percentage|picklist| |255| | |
|`ActivityUnit`|Activity Unit|picklist| |255| | |
|`AnnualEmissionsInventoryId`|Annual Emissions Inventory ID|reference| |18| | |
|`BaseYear`|Base Year|double| | |4|0|
|`BaseYearActivity`|Base Year Activity|double| | |18|2|
|`BaseYearEmissionIntensity`|Base Year Emissions Intensity|double| | |13|3|
|`BaseYearEmissions`|Base Year Emissions|double| | |18|2|
|`BusinessLine`|Business Line|string| |80| | |
|`BusinessRegion`|Business Region|picklist| |40| | |
|`Category`|Category|picklist| |255| | |
|`Country`|Country|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomAbsoluteContractionPct`|Custom Absolute Contraction Percentage|percent| | |18|2|
|`CustomTargetSettingMethod`|Custom Target Setting Method|string| |80| | |
|`CustomTargetType`|Custom Target Type|string| |80| | |
|`Description`|Description|string| |255| | |
|`EmissionsActivityId`|Emissions Activity ID|reference| |18| | |
|`EmssnRdctnCommitmentId`|Emissions Reduction Commitment ID|reference| |18| | |
|`Id`|Emissions Reduction Target ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Level`|Level|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`OtherTargetKpi`|Other Target KPI|picklist| |40| | |
|`OtherTargetKpiChangePercentage`|Other Target KPI Change Percentage|percent| | |18|2|
|`OtherTargetKpiInBaseYear`|Other Target KPI in Base Year|double| | |18|2|
|`OtherTargetKpiInTargetYear`|Other Target KPI in Target Year|double| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEmissionsCalculator`|Target Emissions Calculator|picklist| |255| | |
|`TargetEmssnChangePercentage`|Target Emissions Change Percentage|percent| | |18|2|
|`TargetEmssnIntensityChangePct`|Target Emissions Intensity Change Percentage|percent| | |18|2|
|`TargetSettingMethod`|Target Setting Method|picklist| |255| | |
|`TargetType`|Target Type|picklist| |255| | |
|`TargetYear`|Target Year|picklist| |255| | |
|`TargetYearActivity`|Target Year Activity|double| | |18|2|
|`TargetYearEmissions`|Target Year Emissions|double| | |18|2|
|`TargetYearEmissionsIntensity`|Target Year Emissions Intensity|double| | |13|3|
|`TargetYearOutputCalcType`|Target Year Output Calculation Type|picklist| |255| | |

## EmssnReductionTargetFeed

Feed tracking for EmssnReductionTarget.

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

## EmssnReductionTargetHistory

History for tracked fields of EmssnReductionTarget.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EmssnReductionTargetId`|Emissions Reduction Target ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Emissions Reduction Target History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EmssnReductionTargetShare

Sharing for EmssnReductionTarget.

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

