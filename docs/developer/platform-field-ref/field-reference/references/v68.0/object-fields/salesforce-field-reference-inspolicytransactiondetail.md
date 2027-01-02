---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7d366e679718c88f223f4042f9db8ccdff16c3267ff190bad0c1201bcc05746
title: InsPolicyTransactionDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inspolicytransactiondetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inspolicytransactiondetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 978c3ef502e1b4549d372eba168cef1c60d73696d13e04c2a269625fbf75018a
products:
  - Salesforce Platform
---

# InsPolicyTransactionDetail

Represents the details of an insurance policy transaction. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsPolicyTransactionDetail in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ChargeType`|Charge Type|picklist| |255| | |
|`Commission`|Commission|currency| | |18|2|
|`ContractGroupPlanId`|Contract Group Plan ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Fee`|Fee|currency| | |18|2|
|`GroupClassId`|Group Class ID|reference| |18| | |
|`Id`|Insurance Policy Transaction Detail ID|id| |18| | |
|`InsurancePolicyTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentTransactionDetailId`|Insurance Policy Transaction Detail ID|reference| |18| | |
|`Premium`|Premium|currency| | |18|2|
|`ReferenceObjectId`|Reference Object ID|reference| |18| | |
|`ReferenceObjectSourceId`|Reference Object Source ID|reference| |18| | |
|`ReferenceObjectVersionId`|Reference Object Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tax`|Tax|currency| | |18|2|

## InsPolicyTransactionDetailFeed

Feed tracking for InsPolicyTransactionDetail.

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

## InsPolicyTransactionDetailHistory

History for tracked fields of InsPolicyTransactionDetail.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Transaction Detail History ID|id| |18| | |
|`InsPolicyTransactionDetailId`|Insurance Policy Transaction Detail ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

