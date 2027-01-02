---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d52176bfc971c1341f3bae1a8103ac636daa819e0cae28807fabb8b7cca97dd
title: ApplicationFormProductProposal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationformproductproposal.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationformproductproposal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7554428372c471e81bd5314dbf24c5874096d39159c6a4ecdaab784a3a893b19
products:
  - Salesforce Platform
---

# ApplicationFormProductProposal

Represents the proposal presented by the financial institution to the applicant with details of interest rate, monthly payment, validity dates, and total interest. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationFormProductProposal in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalDetails`|Additional Details|textarea| |131072| | |
|`Amount`|Amount|currency| | |18|2|
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`ApplicationFormProductId`|Application Form Product ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Application Form Product Proposal ID|id| |18| | |
|`InterestRate`|Interest Rate|percent| | |5|2|
|`InterestRateType`|Interest Rate Type|picklist| |40| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsManualReviewRequired`|Manual Review Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MonthlyPayment`|Monthly Payment|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`ProposalGenerationMethod`|Proposal Generation Method|picklist| |255| | |
|`SelectedBy`|Selected By|picklist| |40| | |
|`Stage`|Stage|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Term`|Term|int|9| | | |
|`TotalInterest`|Total Interest|currency| | |18|2|
|`ValidEndDate`|Valid End Date|date| | | | |
|`ValidStartDate`|Valid Start Date|date| | | | |

## ApplicationFormProductProposalFeed

Feed tracking for ApplicationFormProductProposal.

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

## ApplicationFormProductProposalHistory

History for tracked fields of ApplicationFormProductProposal.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormProductProposalId`|Application Form Product Proposal ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form Product Proposal History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

