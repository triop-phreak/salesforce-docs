---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 661cc4770ab5c98ef81e08019ce5a402aa37a4cbdc684d173a9ba40bc3a63658
title: LoanApplicantIncome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicantincome.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicantincome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225e71e7ae7ce73e47678e86fa4be80b2231b6cc66fef8dbddeb325275c31573
products:
  - Financial Services
---

# LoanApplicantIncome

Represents details about the borrower and co-borrower current monthly income. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### IncomeExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable). This field is unique within your organization.

### IncomeSourceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Source of borrower's monthly non-employment income.
- **Possible values**:

  - `Alimony`
  - `Automobile Allowance`
  - `Boarder Income`
  - `Capital Gains`
  - `Child Support`
  - `Disability`
  - `Foster Care`
  - `Housing or Parsonage`
  - `Interest and Dividends`
  - `Mortgage Credit Certificate`
  - `Mortgage Differential Payments`
  - `Notes Receivable`
  - `Other`
  - `Public Assistance`
  - `Retirement`
  - `Royalty Payments`
  - `Separate Maintenance`
  - `Social Security`
  - `Trust`
  - `Unemployment Benefits`
  - `VA Compensation`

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
- **Description**: ID of the borrower associated with this income.

### LoanApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the loan application associated with this income or expense.

### MonthlyIncomeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Amount of the borrower's monthly non-employment income from this source.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the other monthly income.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicantIncomeChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicantIncomeFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicantIncomeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [LoanApplicantIncomeOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [LoanApplicantIncomeShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
