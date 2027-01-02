---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 555ae4044b7517a912c73ea514311a2687d6fd9d2b2f522180e29ddf6c928b65
title: LoanApplicationLiability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicationliability.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicationliability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0468b3f74a1eaf03bb323a3e5a53694381a50bb130748b6473f005a05ebef3f
products:
  - Financial Services
---

# LoanApplicationLiability

Represents details about the borrower and co-borrower current liabilities. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### AccountNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Borrower's account number with lender or creditor.

### AccountType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Personal debt borrower owes like credit card balances, other debts, and leases.
- **Possible values**:

  - `Installment`
  - `Lease`
  - `Open 30-Day`
  - `Other`
  - `Revolving`

### CreditLimitAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Credit limit of real estate loan or line of credit.

### CreditorName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Lender or creditor owed the debt.

### IsJointLiability

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LiabilityClass

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Include the liability's monthly payment in this liability class monthly payment total.
- **Possible values**:

  - `Financial`
  - `Other`
  - `Real Estate`

### LiabilityExtIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: ID that uniquely identifies imported data in an external data source (if applicable). This field is unique within your organization.

### LoanApplicationAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the loan application real estate asset associated with a real estate liability.

### LoanApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the loan application associated with this liability.

### LoanType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Existing real estate loan type.
- **Possible values**:

  - `Conventional`
  - `Federal Housing Authority`
  - `Other`
  - `USDA or Rural Housing Service`
  - `Veterans Affairs`

### MonthlyPaymentAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Borrower's monthly payment required to keep debt account current.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the loan application liability.

### OtherLiabilityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies type of other borrower expense or liability.
- **Possible values**:

  - `Alimony`
  - `Child Support`
  - `Job Related Expenses`
  - `Other`
  - `Separate Maintenance`

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who owns this record.

### ShouldBePaidInFull

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether borrower to pay off debt on or before closing.

### UnpaidBalanceAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Unpaid liability balance when borrower completed loan application.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicationLiabilityChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicationLiabilityFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [LoanApplicationLiabilityHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [LoanApplicationLiabilityOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [LoanApplicationLiabilityShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
