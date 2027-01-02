---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fb35eb4a7e81ac5f75a66c741ab0fad7dc8cf9b44ae8632b5ff2fc464b6112d
title: PartyProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e286125c0d363f22f975edc0074c94fa60664462c2f43382a7754deb3926addd
products:
  - Salesforce Platform
---

# PartyProfile

Represents information about the profile of a party, such as an account. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyProfile in the *Agentforce Health Developer Guide*, *Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicantId`|Applicant ID|reference| |18| | |
|`BusLicIssAuthorityName`|Business License Issuing Authority Name|string| |255| | |
|`BusinessEntityCtryofInc`|Business Entity Country of Incorporation|picklist| |40| | |
|`BusinessEntityCtryofRgstr`|Business Entity Country of Registration|picklist| |40| | |
|`BusinessEntityIncDate`|Business Entity Incorporation Date|date| | | | |
|`BusinessEntityIncNumber`|Business Entity Incorporation Number|string| |255| | |
|`BusinessEntityPreviousNames`|Business Entity Previous Names|string| |255| | |
|`BusinessEntityRgstrDate`|Business Entity Registration Date|date| | | | |
|`BusinessEntityRgstrNumber`|Business Entity Registration Number|string| |255| | |
|`BusinessEntityTradeName`|Business Entity Trade Name|string| |255| | |
|`BusinessEntityType`|Business Entity Type|picklist| |40| | |
|`Citizenship`|Citizenship|multipicklist| |4099|0| |
|`ContactId`|Contact ID|reference| |18| | |
|`CountryOfDomicile`|Domicile Country|picklist| |40| | |
|`CountryofBirth`|Birth Country|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditScore`|Credit Score|double| | |18|0|
|`CreditScoreProvider`|Credit Score Agency Name|picklist| |40| | |
|`DateOfBirth`|Date of Birth|date| | | | |
|`EmploymentIndustry`|Employment Industry|picklist| |40| | |
|`EmploymentType`|Employment Type|picklist| |40| | |
|`EndDate`|End Date|datetime| | | | |
|`Ethnicity`|Ethnicity|picklist| |40| | |
|`FirstName`|First Name|string| |255| | |
|`FullName`|Full Name|string| |255| | |
|`FundSource`|Fund Source|multipicklist| |4099|0| |
|`Gender`|Gender|picklist| |40| | |
|`HouseholdAccountId`|Account ID|reference| |18| | |
|`Id`|Party Profile ID|id| |18| | |
|`Industry`|Industry|picklist| |40| | |
|`IndustryClassificationCode`|Industry Classification Code|picklist| |40| | |
|`IsAged`|Aged|boolean| | | | |
|`IsBusEntyListonStockExch`|BE Listed on Stock Exchange|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDisabled`|Disabled|boolean| | | | |
|`IsInstitutionalized`|Institutionalized|boolean| | | | |
|`IsLowIncome`|Low Income|boolean| | | | |
|`IsMedicaidEligible`|Medicaid Eligible|boolean| | | | |
|`IsNetWorthHigh`|High Net Worth|boolean| | | | |
|`IsOffBoarded`|Off-Boarded|boolean| | | | |
|`IsRecalculationRequired`|Recalculation Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastName`|Last Name|string| |255| | |
|`LastProfileReviewDate`|Last Profile Review Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`LegalEntityIdentifier`|Legal Entity Identifier|string| |255| | |
|`MiddleName`|Middle Name|string| |255| | |
|`Name`|Party Profile Name|string| |255| | |
|`Nationality`|Nationality|picklist| |40| | |
|`NextProfileReviewDate`|Next Profile Review Date|datetime| | | | |
|`OffBoardingComments`|Off-Boarding Comment|textarea| |1000| | |
|`OffBoardingReason`|Off-Boarding Reason|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreferredCommunicationMethod`|Preferred Communication Method|picklist| |40| | |
|`Prefix`|Prefix|string| |255| | |
|`PrimaryEmail`|Primary Email|string| |255| | |
|`PrimaryIdentificationName`|Primary Identification Name|string| |255| | |
|`PrimaryIdentifier`|Primary Identifier|string| |255| | |
|`PrimaryIdentifierType`|Primary Identification Type|picklist| |40| | |
|`PrimaryPhone`|Primary Phone|phone| |40| | |
|`Race`|Race|picklist| |40| | |
|`RelatedPartyProfileId`|Party Profile ID|reference| |18| | |
|`ResidentType`|Resident Type|picklist| |40| | |
|`ReviewDecision`|Review Decision|picklist| |40| | |
|`Stage`|Stage|picklist| |40| | |
|`StartDate`|Start Date|datetime| | | | |
|`StockExchangeName`|Stock Exchange Name|multipicklist| |4099|0| |
|`Suffix`|Suffix|string| |255| | |
|`SurnameAtBirth`|Birth Surname|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxpayerIdentificationNumber`|Taxpayer Identification Number|string| |255| | |
|`TaxpayerIdentificationType`|Taxpayer Identification Type|picklist| |40| | |
|`Type`|Type|picklist| |255| | |

## PartyProfileFeed

Feed tracking for PartyProfile.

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

## PartyProfileHistory

History for tracked fields of PartyProfile.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Profile History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyProfileId`|Party Profile ID|reference| |18| | |

## PartyProfileShare

Sharing for PartyProfile.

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

