---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ebf0a4a079417badb731a8e6f655a37039b86aecd753fb67488e0fdfa22c26b
title: PartyFinancialLiability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyfinancialliability.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyfinancialliability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e157db8f9f1f3e8c9929ea37690c356803806dd9a6ccb27e5e93d634ae040196
products:
  - Salesforce Platform
---

# PartyFinancialLiability

Represents information about a financial liability held by a party. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyFinancialLiability in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicantId`|Applicant ID|reference| |18| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EstimatedMonthlyPayment`|Estimated Monthly Payment|currency| | |18|2|
|`Id`|Party Financial Liability ID|id| |18| | |
|`InterestRate`|Interest Rate|percent| | |5|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReadOnly`|Read Only|boolean| | | | |
|`IsRepaymentActive`|Repayment Active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Lender`|Lender|string| |255| | |
|`LiabilityAccountIdentifier`|Liability Account Identifier|string| |255| | |
|`Name`|Name|string| |255| | |
|`OutstandingBalance`|Outstanding Balance|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PartyId`|Party ID|reference| |18| | |
|`SharePercent`|Share Percent|percent| | |8|5|
|`ShareType`|Share Type|picklist| |40| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Term`|Remaining Term|string| |255| | |
|`Type`|Type|picklist| |40| | |
|`UsageType`|Usage Type|picklist| |255| | |
|`VerficationStatus`|Verfication Status|picklist| |40| | |
|`VerificationDate`|Verification Date|date| | | | |

## PartyFinancialLiabilityFeed

Feed tracking for PartyFinancialLiability.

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

## PartyFinancialLiabilityHistory

History for tracked fields of PartyFinancialLiability.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Financial Liability History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyFinancialLiabilityId`|Party Financial Liability ID|reference| |18| | |

## PartyFinancialLiabilityShare

Sharing for PartyFinancialLiability.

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

