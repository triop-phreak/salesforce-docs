---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8eb0968553b7733c038c10027bf0ed81c5cf351e835759eb1d23ed31df14ff1
title: EmssnRdctnCommitment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emssnrdctncommitment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emssnrdctncommitment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6470a698c51fb9538fbd6ba9c2448b34d5d7b7276ca98b8cf282ee9938c90f60
products:
  - Salesforce Platform
---

# EmssnRdctnCommitment

Represents information about a company's commitment to reducing its carbon emissions. This commitment is in line with the Paris Agreement’s goal to achieve a low-carbon future. For example, companies sign the Business Ambition for 1.5°C commitment letter and commit to set emission reduction targets to limit temperature rise to 1.5°C above pre-industrial levels.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EmssnRdctnCommitment in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalDate`|Approval Date|date| | | | |
|`CommitmentLetterId`|ContentDocument ID|reference| |18| | |
|`CommitmentProgram`|Commitment Program|picklist| |255| | |
|`CommitmentType`|Commitment Type|picklist| |255| | |
|`CompanyBusinessRegion`|Company Business Region|picklist| |40| | |
|`CompanyEmployeeCount`|Company Employee Count|int|9| | | |
|`CompanySector`|Company Sector|multipicklist| |4099|0| |
|`CompanyType`|Company Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomCommitmentProgram`|Custom Commitment Program|string| |255| | |
|`CustomCommitmentType`|Custom Commitment Type|string| |255| | |
|`Id`|Emissions Reduction Commitment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSmallandMediumEnterprise`|Small and medium enterprise|boolean| | | | |
|`IsTargetUsedForForecasting`|Target used for forecasting|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryContactId`|Contact ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetSettingDueDate`|Target Setting Due Date|date| | | | |

## EmssnRdctnCommitmentFeed

Feed tracking for EmssnRdctnCommitment.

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

## EmssnRdctnCommitmentHistory

History for tracked fields of EmssnRdctnCommitment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EmssnRdctnCommitmentId`|Emissions Reduction Commitment ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Emissions Reduction Commitment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EmssnRdctnCommitmentShare

Sharing for EmssnRdctnCommitment.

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

