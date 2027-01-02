---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13691f042c2f3f34f08d25af936cb860b1ca34633d725a904c3649148f2da336
title: LoanApplicantEmployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicantemployment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicantemployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff7389839799d933bec76616c328031415ecf396dcd3906dfb6d7a7813e0553f
products:
  - Financial Services
---

# LoanApplicantEmployment

Represents details about the borrower's or co-borrower's current and past employment. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### CurrentJobAdditionalMonthCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Additional number of months employed at this job (less than 12).

### CurrentJobYearCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Number of full years employed at this job.

### EmployerAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: Address of borrower's employer or business.

### EmployerCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address city.

### EmployerCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address country.

### EmployerGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

### EmployerLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Longitude to specify the precise geolocation of the address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### EmployerLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Used with Latitude to specify the precise geolocation of the address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### EmployerName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of borrower's employer or business.

### EmployerPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Employer's phone number.

### EmployerPostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address postal code.

### EmployerState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address state.

### EmployerStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The address street.

### EmploymentExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable). This field is unique within your organization.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's last date of employment at this job.

### IsLessThanQuarterShare

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower owns less than 25 percent of this business (if applicable).

### IsRelToTransactionParty

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is employed by a family member, propery seller, real estate agent, or other person party to the loan application transaction.

### IsSelfEmployed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is self-employed or owns the business.

### JobTitle

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The borrowers job title or employer’s business or industry type.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LoanApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the borrower associated with employment details.

### LoanApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the loan application associated with this borrower's employment information.

### MonthlyBaseIncomeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's base monthly income from this job.

### MonthlyBonusAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly bonus from this job.

### MonthlyCommissionAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly commission from this job.

### MonthlyIncome

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly income or loss from this business.

### MonthlyMilitaryEntlAmt

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly military entitlement from this job.

### MonthlyOtherIncomeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's other monthly income from this job.

### MonthlyOvertimeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly overtime income from this job.

### MonthlyTotalIncomeAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: Borrower's total monthly income from this job.
- **Formula**:

  

  ```nolang
  MonthlyBaseIncomeAmount + MonthlyOvertimeAmount + MonthlyBonusAmount + MonthlyCommissionAmount + MonthlyMilitaryEntlAmt + MonthlyOtherIncomeAmount
  ```

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the loan applicant employment.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Date borrower started working at this job.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicantEmploymentChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicantEmploymentFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicantEmploymentHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [LoanApplicantEmploymentOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [LoanApplicantEmploymentShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
