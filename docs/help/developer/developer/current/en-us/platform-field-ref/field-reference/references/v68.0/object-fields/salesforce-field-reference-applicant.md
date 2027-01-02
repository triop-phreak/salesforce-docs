---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cd9d74a3d013cd330a5f879aca96e15263f99a30253472739f748a7e586a13f
title: Applicant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f789e46e364cb66cb8ce1f32949e91a8d23513324872b3b68e7d108f83bca8c
products:
  - Salesforce Platform
---

# Applicant

Specify the care program enrollee represented as an applicant. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Applicant in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, and *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`BirthDate`|Birth Date|date| | | | |
|`BusinessEntityName`|Business Entity Name|string| |255| | |
|`BusinessEntityPrimCtctId`|Business Entity Primary Contact ID|reference| |18| | |
|`BusinessEntityType`|Business Entity Type|picklist| |40| | |
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DebtToIncomeRatio`|Debt To Income Ratio|int|9| | | |
|`Email`|Email|email| |80| | |
|`ExpenseToIncomeRatio`|Expense To Income Ratio|int|9| | | |
|`FirstName`|First Name|string| |255| | |
|`GroupExposure`|Group Exposure|currency| | |18|2|
|`Id`|Applicant ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLivingTogether`|Is Living Together|boolean| | | | |
|`IsPreparingFood`|Is Preparing Food|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |255| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MiddleName`|Middle Name|string| |255| | |
|`Name`|Name|string| |255| | |
|`PartyProfileId`|Party Profile ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`PhoneType`|Phone Type|picklist| |40| | |
|`Role`|Role|picklist| |40| | |
|`Salutation`|Salutation|picklist| |40| | |
|`Stage`|Stage|picklist| |40| | |
|`Suffix`|Suffix|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UniqueReferenceNumber`|Unique Reference Number|string| |255| | |

## ApplicantFeed

Feed tracking for Applicant.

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

## ApplicantHistory

History for tracked fields of Applicant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantId`|Applicant ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Applicant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

