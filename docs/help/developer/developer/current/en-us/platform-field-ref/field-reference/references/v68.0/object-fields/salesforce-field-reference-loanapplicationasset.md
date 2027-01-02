---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f507db6bef1d9629d0a611cd31519f1b1b07de95d38b57fb95b259de61ff31b
title: LoanApplicationAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicationasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicationasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32d17a79437ddfa8707e56fd1fd7ca795dbaa511261cd43f83eb18640ad6b121
products:
  - Salesforce Platform
---

# LoanApplicationAsset

Represents details about the borrower's and co-borrower's current personal and real property. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicationAsset in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountNumber`|Financial Account Number|string| |255| | |
|`AccountType`|Account Type|picklist| |40| | |
|`AssetClass`|Asset Class|picklist| |40| | |
|`AssetExtIdentifier`|Loan Application Asset External ID|string| |255| | |
|`AssetType`|Asset Type|picklist| |40| | |
|`CashOrMarketValue`|Cash or Market Value|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DispositionType`|Real Estate Status|picklist| |40| | |
|`FinancialInstitutionName`|Financial Institution|string| |255| | |
|`GrossMonthlyRentalIncome`|Gross Rental Income from Real Estate|currency| | |18|2|
|`Id`|Loan Application Asset ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsJointAsset`|Joint Asset|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`NetMonthlyRentalIncome`|Net Real Estate Rental Income|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PresentMarketValue`|Real Estate Value|currency| | |18|2|
|`RealEstateAddress`|Real Estate Address|address| | | | |
|`RealEstateCity`|Real Estate City|string| |40| | |
|`RealEstateCountry`|Real Estate Country|string| |80| | |
|`RealEstateGeocodeAccuracy`|Real Estate Geocode Accuracy|picklist| |40| | |
|`RealEstateLatitude`|Real Estate Latitude|double| | |18|15|
|`RealEstateLongitude`|Real Estate Longitude|double| | |18|15|
|`RealEstateMonthlyExpense`|Other Monthly Real Estate Expenses|currency| | |18|2|
|`RealEstatePostalCode`|Real Estate Postal Code|string| |20| | |
|`RealEstateState`|Real Estate State|string| |80| | |
|`RealEstateStreet`|Real Estate Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoanApplicationAssetFeed

Feed tracking for LoanApplicationAsset.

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

## LoanApplicationAssetHistory

History for tracked fields of LoanApplicationAsset.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Application Asset History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicationAssetId`|Loan Application Asset ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoanApplicationAssetShare

Sharing for LoanApplicationAsset.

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

