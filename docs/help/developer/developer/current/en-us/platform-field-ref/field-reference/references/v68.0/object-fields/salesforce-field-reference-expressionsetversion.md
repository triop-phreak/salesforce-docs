---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 905114d490b73c6608c34c42019b933e4e98da8b89a342a31e18008e918454b2
title: ExpressionSetVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expressionsetversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expressionsetversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6773addace60049bc8593f25fcb0b2a81266563ea41ec9e2dd258ab4d387c5da
products:
  - Salesforce Platform
---

# ExpressionSetVersion

Represents information about a specific version of an expression set. This object is also accessible through the UI API, which enables its use in components like Lightning Web Components (LWC). This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ExpressionSetVersion in the *Expression Set Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DecimalScale`|Decimal Scale|int|9| | | |
|`Description`|Description|string| |255| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`ExpressionSetDefinitionVerId`|ExpressionSetDefinitionVersion ID|reference| |18| | |
|`ExpressionSetId`|Expression Set ID|reference| |18| | |
|`Id`|Expression Set Version ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLoopingEnabled`|Looping Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LatestSimulationResult`|Latest Simulation Result|textarea| |131072| | |
|`LoopEndVariableName`|Loop End Variable Name|textarea| |255| | |
|`LoopIncrementVariableName`|Loop Increment Variable Name|textarea| |255| | |
|`LoopStartVariableName`|Loop Start Variable Name|textarea| |255| | |
|`Name`|Version Name|string| |255| | |
|`Rank`|Rank|int|9| | | |
|`ShouldShowExplExternally`|Show Explanation Externally|boolean| | | | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionNumber`|Version Number|int|9| | | |

## ExpressionSetVersionFeed

Feed tracking for ExpressionSetVersion.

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

## ExpressionSetVersionHistory

History for tracked fields of ExpressionSetVersion.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`ExpressionSetVersionId`|Expression Set Version ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Expression Set Version History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

