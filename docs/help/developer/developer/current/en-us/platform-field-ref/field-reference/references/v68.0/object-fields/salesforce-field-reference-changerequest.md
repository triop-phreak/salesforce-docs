---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2efd9297a10cd91e2afaf4992bf67ee77e80c1cc75d33fd48ee29d690aae4dc0
title: ChangeRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-changerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-changerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11fc0c941aea208e9fcc95d71a42f5f7f71fb8254c60c489d57b6f390b12da05
products:
  - Salesforce Platform
---

# ChangeRequest

Represents a decision to implement a formal request for a change (RFC). This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ChangeRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_changerequest.htm) in the *Agentforce IT Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BusinessJustification`|Business Justification|textarea| |32000| | |
|`BusinessReason`|Business Reason|picklist| |40| | |
|`Category`|Category|picklist| |40| | |
|`ChangeRequestNumber`|Change Request Number|string| |255| | |
|`ChangeType`|Type of Change|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created On|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`EstimatedEndTime`|End Time (Estimated)|datetime| | | | |
|`EstimatedStartTime`|Start Time (Estimated)|datetime| | | | |
|`FinalReviewDateTime`|Reviewed On|datetime| | | | |
|`FinalReviewNotes`|Final Review Notes|textarea| |32000| | |
|`Id`|Change Request ID|id| |18| | |
|`Impact`|Impact|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified On|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`RemediationPlan`|Remediation Plan|textarea| |32000| | |
|`ReviewerId`|Reviewer ID|reference| |18| | |
|`RiskImpactAnalysis`|Impact Analysis|textarea| |32000| | |
|`RiskLevel`|Risk Level|picklist| |40| | |
|`Status`|Status|picklist| |40| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`Subject`|Subject|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ChangeRequestFeed

Feed tracking for ChangeRequest.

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

## ChangeRequestHistory

History for tracked fields of ChangeRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChangeRequestId`|Change Request ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Change Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ChangeRequestShare

Sharing for ChangeRequest.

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

