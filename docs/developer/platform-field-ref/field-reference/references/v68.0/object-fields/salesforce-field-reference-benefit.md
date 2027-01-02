---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d45695a2ed2323fdd176f142ab491cb3ed30f560e785ff6525397e2a442eaf4
title: Benefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 713e4fb3f6c966bf8c777aa5bfa08aea49c927a25f3bbf9f8d2f6868cf2eb50d
products:
  - Salesforce Platform
---

# Benefit

Represents the benefits provided by public sector agencies that aim to support citizens and their businesses. This object stores whether the benefit is for financial or service-based organizations.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Benefit in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Education Cloud Developer Guide*, *Loyalty Management Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitActionId`|Benefit Action ID|reference| |18| | |
|`BenefitManagerId`|User ID|reference| |18| | |
|`BenefitStatus`|Benefit Status|picklist| |40| | |
|`BenefitTypeId`|Benefit Type ID|reference| |18| | |
|`BnftDisbFieldSetApiName`|Benefit Disbursement Field Set|string| |255| | |
|`BudgetAmount`|Budget Amount|currency| | |18|2|
|`BudgetAmountUsed`|Budget Amount Used|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentMonthDisbursedQty`|Current Month Disbursed Quantity|double| | |18|0|
|`CurrentYearAssignedQty`|Current Year Assigned Quantity|double| | |18|0|
|`CurrentYearDisbursedQty`|Current Year Disbursed Quantity|double| | |18|0|
|`Description`|Description|textarea| |1000| | |
|`EligibilityExpressionSetId`|Expression Set ID|reference| |18| | |
|`EligibleAmountExpressionSetId`|Expression Set ID|reference| |18| | |
|`EndDateTime`|End Date|datetime| | | | |
|`EnrolleeAmountLimit`|Enrollee Amount Limit|currency| | |18|2|
|`EnrolleeLimitFrequency`|Enrollee Limit Frequency|picklist| |40| | |
|`EnrolleeTrxnAmountLimit`|Enrollee Transaction Amount Limit|currency| | |18|2|
|`EnrollmentCount`|Enrollment Count|int|9| | | |
|`GoalDefinitionId`|Goal Definition ID|reference| |18| | |
|`Id`|Benefit ID|id| |18| | |
|`ImageUrl`|Image URL|url| |1000| | |
|`IsActive`|Active|boolean| | | | |
|`IsBenefitCalculated`|Benefit Calculated|boolean| | | | |
|`IsBenefitSelectionAllowed`|Benefit Selection Allowed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxBenefitAmount`|Maximum Benefit Amount|currency| | |18|2|
|`MinBenefitAmount`|Minimum Benefit Amount|currency| | |18|2|
|`Name`|Benefit Name|string| |255| | |
|`PayeeType`|Payee Type|picklist| |40| | |
|`PayoutFrequency`|Payout Frequency|picklist| |255| | |
|`PreviousMonthDisbursedQty`|Previous Month Disbursed Quantity|double| | |18|0|
|`PreviousYearAssignedQty`|Previous Year Assigned Quantity|double| | |18|0|
|`PreviousYearDisbursedQty`|Previous Year Disbursed Quantity|double| | |18|0|
|`PrioritySequence`|Priority Sequence|int|9| | | |
|`Product2Id`|Product ID|reference| |18| | |
|`ProgramId`|Program ID|reference| |18| | |
|`RecertificationFrequency`|Recertification Frequency|int|9| | | |
|`Rule`|Rule API Name|string| |255| | |
|`StartDateTime`|Start Date|datetime| | | | |
|`StartRecertificationFrom`|Start Recertification From|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitId`|Unit of Measure ID|reference| |18| | |
|`Value`|Value|double| | |18|0|

## BenefitFeed

Feed tracking for Benefit.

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

## BenefitHistory

History for tracked fields of Benefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitId`|Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Benefit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

