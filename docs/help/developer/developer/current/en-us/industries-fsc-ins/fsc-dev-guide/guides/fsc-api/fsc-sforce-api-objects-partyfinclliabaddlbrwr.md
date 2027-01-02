---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0abe63acc941f68c3687b54e24a4431b984d6c5dbf9ccda9243e95d9d0b7f338
title: PartyFinclLiabAddlBrwr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-sforce-api-objects-partyfinclliabaddlbrwr.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-sforce-api-objects-partyfinclliabaddlbrwr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db5c1c6247df6c72e57b8573d8dcc5653669ce9e5fcdbbdad1a58d1f0b5f04fd
products:
  - Financial Services
---



# PartyFinclLiabAddlBrwr

Represents information about an additional party associated with a financial liability. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This is a standard object and is available only when you turn on the Financial Account Management Standard Objects setting.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account associated with the financial liability additional party.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Lookup
- **Refers To**: Account

### ApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The applicant associated with the additional borrower of the financial liability.

  This field is a relationship field.

- **Relationship Name**: Applicant
- **Relationship Type**: Lookup
- **Refers To**: Applicant

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The contact associated with the financial liability additional party.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the record.

### PartyFinancialLiabilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial liability held by the additional party.

  This field is a relationship field.

- **Relationship Name**: PartyFinancialLiability
- **Relationship Type**: Lookup
- **Refers To**: PartyFinancialLiability

### PartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party profile associated with the additional borrower of the financial liability.

  This field is a relationship field.

- **Relationship Name**: PartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### SharePercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of the financial liability held by the additional party.

### SourceSystemIdentifier

- **Type**: external lookup
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The unique identifier of the additional party associated with the financial liability in an external system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyFinclLiabAddlBrwrChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PartyFinclLiabAddlBrwrFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyFinclLiabAddlBrwrHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
