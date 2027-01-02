---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4b5e6e48ce558746fcd4ddb1b9084d6d152bc20389636eddfec03a4c18f57be
title: Asset Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-mortgage-asset-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-asset-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bed372544dc7af20aa5193205c84564d3ce5c53da3535a1b5aaba06bd8fab5d2
products:
  - Financial Services
---

# Asset Output

Represents details about the borrower's and co-borrower's current personal and real property.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountNumber`|String|Account number associated with financial institution holding asset.|Small, 48.0|48.0|
|`accountType`|String|Identifies asset account type.|Small, 48.0|48.0|
|`assetClass`|String|Identifies which asset class total to include the asset's value in.|Small, 48.0|48.0|
|`assetType`|String|Identifies type of other asset.|Small, 48.0|48.0|
|`borrowersExternalIds`|String[]|External IDs of borrower and co-borrowers.|Big, 48.0|48.0|
|`borrowersIds`|String[]|IDs of borrower and co-borrowers.|Big, 48.0|48.0|
|`cashOrMarketValue`|Double|Asset's cash or current market value.|Small, 48.0|48.0|
|`createdById`|String|ID of the user who created this record.|Small, 48.0|48.0|
|`createdDate`|String|Date and time when this record was created.|Small, 48.0|48.0|
|`dispositionType`|String|Real estate asset's planned future use.|Small, 48.0|48.0|
|`extendedFields`|[Extended Fields Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-extended-fields-output.md)[]|Custom fields related to the asset.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported asset data by external data source (if applicable).|Small, 48.0|48.0|
|`financialInstitutionName`|String|Name of financial institution where financial account is held.|Small, 48.0|48.0|
|`grossMonthlyRentalIncome`|Double|Borrower's monthly rent income collected on real estate asset.|Small, 48.0|48.0|
|`id`|String|ID of the asset.|Small, 48.0|48.0|
|`isDeleted`|Boolean|Indicates whether the asset record is deleted.|Small, 48.0|48.0|
|`isJointAsset`|Boolean|Indicates asset is held jointly.|Small, 48.0|48.0|
|`lastModifiedById`|String|ID of the user who last modified this record.|Small, 48.0|48.0|
|`lastModifiedDate`|String|Date and time when a user last modified this record.|Small, 48.0|48.0|
|`lastReferencedDate`|String|Date and time when a user last referenced this record.|Small, 48.0|48.0|
|`lastViewedDate`|String|Date and time when a user last viewed this record.|Small, 48.0|48.0|
|`loanApplicationId`|String|ID of the loan application record.|Small, 48.0|48.0|
|`name`|String|Name of the loan application asset.|Small, 48.0|48.0|
|`netMonthlyRentalIncome`|Double|Borrower's net monthly income on real estate asset.|Small, 48.0|48.0|
|`ownerId`|String|ID of the user who owns this record.|Small, 48.0|48.0|
|`presentMarketValue`|Double|Cash value of real estate asset if sold today.|Small, 48.0|48.0|
|`realEstateAddress`|[Address Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address-output.md)[]|Real estate asset's address.|Small, 48.0|48.0|
|`realEstateMonthlyExpense`|Double|Borrower's monthly real estate asset expenses including insurance, maintenance, taxes, and miscellaneous costs.|Small, 48.0|48.0|
|`systemModstamp`|String|Date and time when a user or automated process (such as a trigger) last modified this record.|Small, 48.0|48.0|

