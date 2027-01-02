---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91a833fe6f7033105da1dd95f0d1cbecd4b1bf46e774aad29a5e7c27467ea771
title: LoanApplicantAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicantaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicantaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5302e48403ccb4937b827e1c3f0ac220764004b938b5a9229be401828063986
products:
  - Salesforce Platform
---

# LoanApplicantAddress

Represents borrower's or co-borrower's current address information. This object is available in API version XX.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicantAddress in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AddressExtIdentifier`|Loan Applicant Address External ID|string| |255| | |
|`AddressOwnership`|Residence Status|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Loan Applicant Address ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicantId`|Loan Applicant ID|reference| |18| | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`MonthlyRentPayment`|Monthly Rent Payment|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`ResidenceAdditionalMonthCount`|Additional Months in Residence|int|2| | | |
|`ResidenceAddress`|Residence Address|address| | | | |
|`ResidenceCity`|Residence City|string| |40| | |
|`ResidenceCountry`|Residence Country|string| |80| | |
|`ResidenceGeocodeAccuracy`|Residence Geocode Accuracy|picklist| |40| | |
|`ResidenceLatitude`|Residence Latitude|double| | |18|15|
|`ResidenceLongitude`|Residence Longitude|double| | |18|15|
|`ResidencePostalCode`|Residence Postal Code|string| |20| | |
|`ResidenceState`|Residence State|string| |80| | |
|`ResidenceStreet`|Residence Street|textarea| |255| | |
|`ResidenceYearCount`|Years in Residence|int|2| | | |
|`ResidencyType`|Residence Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoanApplicantAddressFeed

Feed tracking for LoanApplicantAddress.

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

## LoanApplicantAddressHistory

History for tracked fields of LoanApplicantAddress.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Applicant Address History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicantAddressId`|Loan Applicant Address ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

