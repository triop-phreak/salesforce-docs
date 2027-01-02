---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc056ceb93bf26912101f476f914982c7fb9f5c3ce74dfd44e8f08515d3bb18
title: LoanApplicationProperty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicationproperty.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicationproperty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 674ad3e1ea303a6476ca383c9c8a0961c253b158d362ae58073953d55bee4e00
products:
  - Financial Services
---

# LoanApplicationProperty

Represents details of the property the loan application finances. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### ExpMonthlyRentalIncome

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Estimated gross monthly rental income per unit if application property is a two to four unit primary residence or investment property.

### ExpNetMonthlyRentalInc

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Estimated net monthly rental income per unit if application property is a two-to-four unit primary residence or investment property.

### IsManufacturedHome

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether application property is a manufactured home.

### IsMixedUseProperty

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether application property includes commercial space set aside for business use.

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
- **Properties**: Create, Filter, Group, Sort
- **Description**: Loan application associated with this property.

### LoanPurposeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: What the borrower will use the loan for.
- **Possible values**:

  - `Other`
  - `Purchase`
  - `Refinance`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the loan application property.

### PropertyAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: Physical address of the property to be financed.

### PropertyCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address city.

### PropertyCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address country.

### PropertyExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable). This field is unique within your organization.

### PropertyGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

### PropertyLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Longitude to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### PropertyLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Latitude to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### PropertyPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address postal code.

### PropertyState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address state.

### PropertyStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address street.

### PropertyUseType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's stated use for the property.
- **Possible values**:

  - `FHA Secondary Residence`
  - `Investment Property`
  - `Primary Residence`
  - `Secondary Residence`

### PropertyValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Estimated present market value of the application property.

### RequestedLoanAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total loan amount the borrower is applying for.

### UnitsFinancedCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of units being financed at this address.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicationPropertyChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicationPropertyFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicationPropertyHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
