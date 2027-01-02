---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b89493526caf6ff24d5f8f4b9c681eb6b03f6e77651375b1689b5b64f283bd0
title: LoanApplicantLiability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-loanapplicantliability.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-loanapplicantliability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b84549ff91c436cf1a593712d3b0469f37b6b4ee4b8c1c07d04b589620b34fc
products:
  - Financial Services
---

# LoanApplicantLiability

Represents a junction between a borrower and a loan application liability. This object is available in API version 47.0 and later.

xxx

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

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
- **Description**: ID of the borrower associated with the liability.

### LoanApplicationLiabilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the loan application associated with the liability.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated number assigned to this record.

### Role

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifies borrower's ownership role for the liability.
- **Default value**: `Co-Holder`
- **Possible values**:

  - `Co-Holder`
  - `Primary`

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [LoanApplicantLiabilityChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [LoanApplicantLiabilityHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
