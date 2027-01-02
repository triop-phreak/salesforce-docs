---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69e02e69a51d0ac49765b80518b10a30173437daf02087b21156e4a9bfe08bbd
title: InsurancePolicyTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicytransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicytransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0967607207f00a69d1adf283817496764ffa34cafa3454ab47941d271c97d429
products:
  - Salesforce Platform
---

# InsurancePolicyTransaction

Represents a transaction related to a change that affects the premium of an insurance policy, such as an endorsement, renewal, or cancellation. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicyTransaction in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingStatus`|Billing Status|picklist| |255| | |
|`Category`|Category|picklist| |255| | |
|`CommissionAmount`|Commission Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`Id`|Insurance Policy Transaction ID|id| |18| | |
|`InsuranceContractTrxnId`|Insurance Contract Transaction ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`InsurancePolicyVersionId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginatingProcess`|Originating Process|picklist| |255| | |
|`ParentTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`PostedDate`|Posted Date|date| | | | |
|`PriorTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalTransactionAmount`|Total Transaction Amount|currency| | |18|2|
|`TransactionAmount`|Transaction Amount|currency| | |18|2|
|`TransactionEffectiveDate`|Transaction Effective Date|datetime| | | | |
|`TransactionFeeAmount`|Transaction Fee|currency| | |18|2|
|`TransactionNumber`|Transaction Number|string| |255| | |
|`TransactionPostedDate`|Transaction Posted Date|datetime| | | | |
|`TransactionTaxAmount`|Transaction Tax|currency| | |18|2|
|`Type`|Type|picklist| |40| | |

## InsurancePolicyTransactionFeed

Feed tracking for InsurancePolicyTransaction.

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

## InsurancePolicyTransactionHistory

History for tracked fields of InsurancePolicyTransaction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Transaction History ID|id| |18| | |
|`InsurancePolicyTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

