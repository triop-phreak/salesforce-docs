---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 246ebf24f92602514a7f788e278e61acc72f770bc2fab73721a3d2963e8d9126
title: LoanApplicant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicant.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd3263d97c399eed3cfbab7dcfc607488bef94d8765922192e7d8c8a14ccfa91
products:
  - Salesforce Platform
---

# LoanApplicant

Represents details of the borrower or co-borrower for the loan application. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicant in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantExtIdentifier`|Applicant External ID|string| |255| | |
|`AsianRaceSubType`|Asian Race|multipicklist| |4099|0| |
|`BorrowerType`|Borrower Type|picklist| |255| | |
|`CitizenshipStatus`|Citizenship Status|picklist| |40| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DependentCount`|Number of Dependents|int|2| | | |
|`DependentsAge`|Dependents' Ages|string| |255| | |
|`EthnicitySubType`|Ethnicity Origin|multipicklist| |4099|0| |
|`EthnicityType`|Ethnicity|picklist| |40| | |
|`GenderType`|Gender|picklist| |40| | |
|`HasMilitaryService`|Military Service|boolean| | | | |
|`Id`|Loan Applicant ID|id| |18| | |
|`IsActiveMilitary`|Currently on Active Military Duty|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsJointCredit`|Joint Credit|boolean| | | | |
|`IsSurvivingMilitarySpouse`|Surviving Military Spouse|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`MaritalStatus`|Marital Status|picklist| |40| | |
|`MilitaryTourExpirationMonth`|Military Tour Expiration Month|int|2| | | |
|`MilitaryTourExpirationYear`|Military Tour Expiration Year|int|4| | | |
|`Name`|Name|string| |255| | |
|`OtherAsianRaceSubType`|Other Asian Race|string| |255| | |
|`OtherEthnicitySubType`|Other Ethnicity Origin Description|string| |255| | |
|`OtherPacIslandSubType`|Other Pacific Islander Race|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PacIslandSubType`|Pacific Islander Race|multipicklist| |4099|0| |
|`PreferredLanguage`|Preferred Language for Communication|picklist| |40| | |
|`RaceType`|Race|multipicklist| |4099|0| |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TribeName`|Name of Enrolled or Principal Tribe|string| |255| | |
|`WasActiveMilitary`|Past Military Service|boolean| | | | |
|`WasNonActivatedService`|Non-Activated Reserve or National Guard|boolean| | | | |

## LoanApplicantFeed

Feed tracking for LoanApplicant.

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

## LoanApplicantHistory

History for tracked fields of LoanApplicant.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Applicant History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicantId`|Loan Applicant ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoanApplicantShare

Sharing for LoanApplicant.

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

