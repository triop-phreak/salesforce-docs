---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c67d2a4cb87f471d4fe86460be0606069c09b8fe5ec8faa6d7c4cfe618ece43d
title: SalesAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesagreement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2ca7faf000499b00d0e3eb0fc0e920eee2398f7e6881ff0558f513c08c4fef7
products:
  - Salesforce Platform
---

# SalesAgreement

Represents a long-term agreement between a buyer and a seller to negotiate price and volume of products.

For more information, see SalesAgreement in the *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivatedDate`|Activated Date|datetime| | | | |
|`ActualsCalculationMode`|Actuals Calculation Mode|picklist| |255| | |
|`AgreementType`|Agreement Type|picklist| |255| | |
|`ApprovedById`|User ID|reference| |18| | |
|`ApprovedDate`|Approved Date|datetime| | | | |
|`CancellationDate`|Cancellation Date|datetime| | | | |
|`CancellationReason`|Cancellation Reason|picklist| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |2000| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Sales Agreement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastActualsCalculatedDate`|Last Actuals Calculated Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PricebookId`|Price Book ID|reference| |18| | |
|`ProductLevel`|Product Level|picklist| |255| | |
|`RenewedFromAgreementId`|Sales Agreement ID|reference| |18| | |
|`RenewedToAgreementId`|Sales Agreement ID|reference| |18| | |
|`ScheduleCount`|Schedule Count|int|9| | | |
|`ScheduleFrequency`|Schedule Frequency|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusCode`|Status Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAgreementAmount`|Total Agreement Amount|currency| | |18|2|
|`TotalProposedAgreementAmount`|Total Proposed Agreement Amount|currency| | |18|2|

## SalesAgreementFeed

Feed tracking for SalesAgreement.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## SalesAgreementHistory

History for tracked fields of SalesAgreement.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Sales Agreement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SalesAgreementId`|Sales Agreement ID|reference| |18| | |

## SalesAgreementShare

Sharing for SalesAgreement.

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

