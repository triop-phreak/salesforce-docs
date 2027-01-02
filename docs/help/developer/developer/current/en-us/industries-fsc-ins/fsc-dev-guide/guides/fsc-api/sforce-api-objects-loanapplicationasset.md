---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe8808515697045e4e9d0b340f2863bf3465a1e3a3cbbd31a5abf82dfbbe864
title: LoanApplicationAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicationasset.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicationasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9821eae681bcfcf2e1d2099c2225254b5ee68da3dfc1079e811f17baa83292c4
products:
  - Financial Services
---

# LoanApplicationAsset

Represents details about the borrower's and co-borrower's current personal and real property. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### AccountNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Account number associated with financial institution holding asset.

### AccountType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies asset account type.
- **Possible values**:

  - `Bonds`
  - `Bridge Loan Proceeds`
  - `Cash Value of Life Insurance`
  - `Certificate of Deposit`
  - `Checking`
  - `Individual Development Account`
  - `Money Market`
  - `Mutual Fund`
  - `Retirement`
  - `Stock Options`
  - `Stocks`
  - `Trust Account`

### AssetClass

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies which asset class total to include the asset's value in.
- **Possible values**:

  - `Financial`
  - `Other`
  - `Real Estate`

### AssetExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable). This field is unique within your organization.

### AssetType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies type of other asset.
- **Possible values**:

  - `Earnest Money`
  - `Employer Assistance`
  - `Other`
  - `Proceeds from Real Estate Property to be sold on or before closing`
  - `Proceeds from Sale of Non-Real Estate Asset`
  - `Rent Credit`
  - `Secured Borrowed Funds`
  - `Sweat Equity`
  - `Trade Equity`
  - `Unsecured Borrowed Funds`

### CashOrMarketValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Asset's cash or current market value.

### DispositionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Real estate asset's planned future use.
- **Possible values**:

  - `Pending Sale`
  - `Retained`
  - `Sold`

### FinancialInstitutionName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of financial institution where financial account is held.

### GrossMonthlyRentalIncome

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly rent income collected on real estate asset.

### IsJointAsset

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates asset is held jointly.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LoanApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the loan application associated with this asset.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the loan application asset.

### NetMonthlyRentalIncome

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's net monthly income on real estate asset.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

### PresentMarketValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Cash value of real estate asset if sold today.

### RealEstateAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: Real estate asset's address.

### RealEstateCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address city.

### RealEstateCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address country.

### RealEstateGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

### RealEstateLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Longitude to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### RealEstateLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Latitude to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### RealEstateMonthlyExpense

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly real estate asset expenses including insurance, maintenance, taxes, and miscellaneous costs.

### RealEstatePostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address postal code.

### RealEstateState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address state.

### RealEstateStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address street.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicationAssetChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicationAssetFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicationAssetHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [LoanApplicationAssetOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [LoanApplicationAssetShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
