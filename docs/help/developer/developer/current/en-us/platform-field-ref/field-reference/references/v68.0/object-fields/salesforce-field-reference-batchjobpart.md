---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32a5faa3ae3f86a293b8a82072363b3a2ea5362eebb757020f5d76f79873e55
title: BatchJobPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-batchjobpart.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-batchjobpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9bd9f3001f6eab3bc4b59ed5c4b5b89bac2bd0d882acd4b8f336920323e9ff6
products:
  - Salesforce Platform
---

# BatchJobPart

Represents one part of a batch job. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BatchJobPart in the *Agentforce Life Sciences Developer Guide* and *Industries Shared Features Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInformation`|Additional Information|textarea| |100000| | |
|`BatchJobId`|Run ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndTime`|End Date|datetime| | | | |
|`ErrorDescription`|Error|string| |1333| | |
|`FailedRecFileBody`|Failed Records File Body|base64| | | | |
|`FailedRecFileContentType`|Failed Records File ContentType|picklist| |255| | |
|`FailedRecFileLength`|Failed Records File Length|int|9| | | |
|`FailedRecFileName`|Failed Records File Name|string| |40| | |
|`FailedRecordCount`|Total Failure|int|9| | | |
|`FailedRowCount`|Total Failure Row|long|18| | | |
|`Id`|Batch Job Part ID|id| |18| | |
|`InputRecordCount`|Input Record|int|9| | | |
|`InputRowCount`|Input Row|long|18| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OutputRecordCount`|Output Record|int|9| | | |
|`OutputRowCount`|Output Row|long|18| | | |
|`ParentBatchJobPartId`|Batch Job Part ID|reference| |18| | |
|`RecordFileBody`|Record File Body|base64| | | | |
|`RecordFileContentType`|Record File ContentType|picklist| |255| | |
|`RecordFileLength`|Record File Length|int|9| | | |
|`RecordFileName`|Record File Name|string| |40| | |
|`RetryCount`|Retry Count|int|9| | | |
|`StartTime`|Start Date|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Node|picklist| |255| | |
|`UserReference`|User Reference|string| |40| | |

## BatchJobPartFeed

Feed tracking for BatchJobPart.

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

## BatchJobPartHistory

History for tracked fields of BatchJobPart.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BatchJobPartId`|Batch Job Part ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Batch Job Part History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

