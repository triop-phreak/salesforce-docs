---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95f785a6fe56599c2ba4f89171fd454053ffbed55fbaaca64a0e04862765c037
title: BatchJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-batchjob.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-batchjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a63d6d7ef66fba0f2d1719f9c0795a3b5f34eb5ab76d2c2afea28b964e6862e
products:
  - Salesforce Platform
---

# BatchJob

Represents an instance of a batch job that is either running and has been run. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BatchJob in the *Agentforce Life Sciences Developer Guide* and *Industries Shared Features Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|textarea| |100000| | |
|`ApiVersion`|API Version|string| |10| | |
|`BatchJobDefinitionId`|Batch Job Definition ID|reference| |18| | |
|`BatchJobDefinitionName`|Batch Job Definition Name|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefinitionType`|Definition Type|picklist| |255| | |
|`EndTime`|End Time|datetime| | | | |
|`ErrorDescription`|Error Description|string| |1333| | |
|`ExecutionStage`|Execution Stage|picklist| |255| | |
|`ExternalReference`|External Reference|string| |255| | |
|`Id`|Run ID|id| |18| | |
|`IsDebugOn`|Is Debug On|boolean| | | | |
|`IsDebugRecipeDeleted`|Is Debug Recipe Deleted|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessGroup`|Group|string| |80| | |
|`QueuingRetryCount`|Queuing Retry Count|int|9| | | |
|`RetryCount`|Retry Count|int|9| | | |
|`RunByUser`|Run By User|reference| |18| | |
|`RuntimeParameter`|Runtime Parameter|textarea| |100000| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalInputRecordCount`|Total Input Record Count|int|9| | | |
|`TotalProcessedRecordCount`|Total Processed Record Count|int|9| | | |
|`TriggerType`|Trigger Type|picklist| |255| | |
|`Type`|Type|picklist| |255| | |
|`UtilisedExecutionLimit`|Utilised Execution Limit|string| |255| | |
|`UtilisedWritebackLimit`|Utilised Writeback Limit|string| |255| | |

## BatchJobFeed

Feed tracking for BatchJob.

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

## BatchJobHistory

History for tracked fields of BatchJob.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchJobId`|Run ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Batch Job History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BatchJobShare

Sharing for BatchJob.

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

