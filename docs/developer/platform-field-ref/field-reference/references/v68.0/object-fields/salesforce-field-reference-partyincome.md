---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5f504b125906c1267ae602b5f6ace1e51fbfaa0a2f2eb39848eeaa13d49cc11
title: PartyIncome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyincome.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyincome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d20c248fe952dc4f16eaf74daab7305acf9344a5ae43d49b2045df1b3a728d0
products:
  - Salesforce Platform
---

# PartyIncome

Represents all income earned by an individual. The income could be from various sources such as salary, commissions, fees, rental properties, and so on.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyIncome in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`ApprovedRecordId`|Party Income ID|reference| |18| | |
|`CalendarYear`|Calendar Year|int|4| | | |
|`ClaimId`|Claim ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmployerAddress`|Employer Address|textarea| |255| | |
|`EmployerId`|Account ID|reference| |18| | |
|`EmployerName`|Employer Name|string| |255| | |
|`EmployerPhone`|Employer Phone|phone| |40| | |
|`EndDate`|End Date|datetime| | | | |
|`Id`|Party Income ID|id| |18| | |
|`IncomeAmount`|Income Amount|currency| | |18|2|
|`IncomeAsOfDate`|Income As Of Date|date| | | | |
|`IncomeFrequency`|Income Frequency|picklist| |40| | |
|`IncomeLossPercent`|Income Loss Percent|percent| | |3|0|
|`IncomeSourceId`|Income Source ID|reference| |18| | |
|`IncomeStatus`|Income Status|picklist| |40| | |
|`IncomeType`|Income Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReadOnly`|Read Only|boolean| | | | |
|`JobTitle`|Job Title|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ModificationReason`|Change/Termination Reason|string| |255| | |
|`Name`|Name|string| |255| | |
|`NetIncome`|Net Income|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PartyId`|Party ID|reference| |18| | |
|`StartDate`|Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |
|`VerificationDate`|Verification Date|date| | | | |
|`VerificationStatus`|Verification Status|picklist| |40| | |
|`VerifiedById`|User ID|reference| |18| | |

## PartyIncomeFeed

Feed tracking for PartyIncome.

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

## PartyIncomeHistory

History for tracked fields of PartyIncome.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Income History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyIncomeId`|Party Income ID|reference| |18| | |

## PartyIncomeShare

Sharing for PartyIncome.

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

