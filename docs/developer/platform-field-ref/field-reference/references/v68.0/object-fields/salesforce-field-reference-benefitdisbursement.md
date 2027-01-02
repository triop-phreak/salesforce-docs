---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48b6d60f5c0379cca0ba87a89db1c7cd1178907b6ec53339dc93a6c7921589c4
title: BenefitDisbursement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitdisbursement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitdisbursement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b2a88779762aec43af3e861b28f43d34bf63f67ed5450df0d80c44aca5a6376
products:
  - Salesforce Platform
---

# BenefitDisbursement

Represents the allocation of an enrollee's benefit that can be made as monetary or non-monetary with different frequencies. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitDisbursement in the *Education Cloud Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualCompletionDate`|Actual Completion Date|datetime| | | | |
|`AdjustmentAmount`|Adjustment Amount|currency| | |18|2|
|`ApprovalStatus`|Approval Status|picklist| |40| | |
|`BenefitAssignmentId`|Benefit Assignment ID|reference| |18| | |
|`BenefitCategory`|Benefit Category|picklist| |40| | |
|`CodeSetId`|Code Set ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DisbursedQuantity`|Disbursed Quantity|double| | |8|2|
|`DisbursementMethod`|Disbursement Method|picklist| |40| | |
|`DisbursementStatus`|Disbursement Status|picklist| |40| | |
|`EndDate`|End Date|datetime| | | | |
|`EntitlementAmount`|Entitlement Amount|currency| | |18|2|
|`ExternalPaymentReference`|External Payment Reference|string| |100| | |
|`Id`|Benefit Disbursement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PaymentDate`|Payment Date|datetime| | | | |
|`PaymentStatus`|Payment Status|picklist| |40| | |
|`PayoutAmount`|Payout Amount|currency| | |18|2|
|`PractitionerFacilityId`|Healthcare Practitioner Facility ID|reference| |18| | |
|`ProgramEnrollmentId`|Program Enrollment ID|reference| |18| | |
|`ProviderFacilitySpecialtyId`|Care Provider Facility Specialty ID|reference| |18| | |
|`RecipientCount`|Recipient Count|int|9| | | |
|`RecipientId`|Recipient ID|reference| |18| | |
|`RecipientType`|Recipient Type|picklist| |40| | |
|`StartDate`|Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

## BenefitDisbursementFeed

Feed tracking for BenefitDisbursement.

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

## BenefitDisbursementHistory

History for tracked fields of BenefitDisbursement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitDisbursementId`|Benefit Disbursement ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Benefit Disbursement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

