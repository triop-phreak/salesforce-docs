---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c8c7377ea4dc977dc12e15ae7b8a238a9426dec14315fd768df858d45e12543
title: LoanApplicant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicant.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5bcbce0a1e9e2c46bd7b93a38df71113f9b5c39cc419402b06e0cf9076b5f9c
products:
  - Financial Services
---

# LoanApplicant

Represents details of the borrower or co-borrower for the loan application. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### ApplicantExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable).

### AsianRaceSubType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Borrower's Asian race.
- **Possible values**:

  - `Asian Indian`
  - `Chinese`
  - `Filipino`
  - `Japanese`
  - `Korean`
  - `Other`
  - `Vietnamese`

### BorrowerType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Applicant's borrower type.
- **Possible values**:

  - `Borrower`
  - `CoBorrower`

### CitizenshipStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's citizenship status.
- **Possible values**:

  - `Non-Permanent Resident Alien`
  - `Permanent Resident Alien`
  - `U.S. Citizen`

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Contact associated with this borrower.

### DependentCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's number of dependents.

### DependentsAge

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Ages of borrower's dependents in a comma-separated list.

### EthnicitySubType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Borrower's ethnicity origin.
- **Possible values**:

  - `Cuban`
  - `Mexican`
  - `Other`
  - `Puerto Rican`

### EthnicityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's ethnicity.
- **Possible values**:

  - `Hispanic or Latino`
  - `I do not wish to provide this information`
  - `Not Hispanic or Latino`

### GenderType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's gender.
- **Possible values**:

  - `Female`
  - `I do not wish to provide this information`
  - `Male`

### HasMilitaryService

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the borrow is serving in the United States Armed Forces or the borrower or the borrower's deceased spouse served in the past.

### IsActiveMilitary

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is currently on active duty with the United States Armed Forces.

### IsJointCredit

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is applying for joint credit.

### IsSurvivingMilitarySpouse

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is a surviving spouse of a veteran.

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
- **Description**: Loan application associated with this borrower.

### MaritalStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's marital status.
- **Possible values**:

  - `Married`
  - `Separated`
  - `Unmarried`

### MilitaryTourExpirationMonth

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Month that borrower's tour of service expires.

### MilitaryTourExpirationYear

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Year that borrower's tour of service expires.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the loan applicant.

### OtherAsianRaceSubType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's Asian race if other is specified.

### OtherEthnicitySubType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's ethnicity if other is selected.

### OtherPacIslandSubType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's native Hawaiian or Pacific Islander race if other is specified.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

### PacIslandSubType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Borrower's native Hawaiian or Pacific Islander race.
- **Possible values**:

  - `Guamanian or Chamorro`
  - `Native Hawaiian`
  - `Other`
  - `Samoan`

### PreferredLanguage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's preferred communication language.
- **Possible values**:

  - `Chinese`
  - `English`
  - `I do not wish to respond`
  - `Korean`
  - `Other`
  - `Spanish`
  - `Tagalog`
  - `Vietnamese`

### RaceType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Borrower's race.
- **Possible values**:

  - `American Indian or Alaska Native`
  - `Asian`
  - `Black or African American`
  - `I do not wish to provide this information`
  - `Native Hawaiian or Other Pacific Islander`
  - `White`

### TribeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Name of borrower's enrolled or principal tribe.

### WasActiveMilitary

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower is currently retired, discharged, or separated from active military duty.

### WasNonActivatedService

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower's only military service was as a non-activated Reserve soldier or as a non-activated member of the National Guard.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicantChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicantFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicantHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [LoanApplicantOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [LoanApplicantShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
