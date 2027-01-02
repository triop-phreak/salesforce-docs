---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db93d109408b240afffbde643c7ec29d7f7eaa95af02b82a373a1a110b83d8dd
title: LoanApplicationProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicationproperty.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicationproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6274c181be516c06fbd2ba4297a6b1afa333737b59c92a24054cd58409215a57
products:
  - Salesforce Platform
---

# LoanApplicationProperty

Represents details of the property the loan application finances. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicationProperty in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExpMonthlyRentalIncome`|Expected Monthly Rental Income|currency| | |18|2|
|`ExpNetMonthlyRentalInc`|Expected Net Monthly Rental Income|currency| | |18|2|
|`Id`|Loan Application Property ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsManufacturedHome`|Manufactured Home|boolean| | | | |
|`IsMixedUseProperty`|Mixed-Use Property|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`LoanPurposeType`|Loan Purpose|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`PropertyAddress`|Property Address|address| | | | |
|`PropertyCity`|Real Estate City|string| |40| | |
|`PropertyCountry`|Real Estate Country|string| |80| | |
|`PropertyExtIdentifier`|Loan Application Property External ID|string| |255| | |
|`PropertyGeocodeAccuracy`|Real Estate Geocode Accuracy|picklist| |40| | |
|`PropertyLatitude`|Real Estate Latitude|double| | |18|15|
|`PropertyLongitude`|Real Estate Longitude|double| | |18|15|
|`PropertyPostalCode`|Real Estate Postal Code|string| |20| | |
|`PropertyState`|Real Estate State|string| |80| | |
|`PropertyStreet`|Real Estate Street|textarea| |255| | |
|`PropertyUseType`|Occupancy Type|picklist| |40| | |
|`PropertyValue`|Property Market Value|currency| | |18|2|
|`RequestedLoanAmount`|Loan Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitsFinancedCount`|Total Units to be Financed|int|3| | | |

## LoanApplicationPropertyFeed

Feed tracking for LoanApplicationProperty.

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

## LoanApplicationPropertyHistory

History for tracked fields of LoanApplicationProperty.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Application Property History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicationPropertyId`|Loan Application Property ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

