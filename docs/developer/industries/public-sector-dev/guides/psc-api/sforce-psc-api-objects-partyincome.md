---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9df4848356b5a3f31bdca7dc01f6720e07aed551b1ffa8dd19a6301634927361
title: PartyIncome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-partyincome.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-partyincome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0f92fb2e011b1929bd56c86793a7feb3df22650ac53b260731e5844fe05aff2
products:
  - Public Sector
---

# PartyIncome

Represents all income earned by an individual. The income could be from various sources such as salary, commissions, fees, rental properties, and so on.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedRecord

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The original verified income record. The system populates this field when an applicant makes a change to existing approved income.

    This field is a relationship field.


### CalendarYear

-   **Type**: int
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the period between January and December for any given year.

### ClaimId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The claim that this party income is associated with.

    This field is a relationship field.

-   **Relationship Name**: Claim
-   **Relationship Type**: Lookup
-   **Refers To**: Claim

### EmployerAddress

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The physical address of the employer.

### EmployerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person account associated with the employer record.

    This field is a relationship field.

-   **Relationship Name**: Employer
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### EmployerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the employer.

### EmployerPhone

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The phone number of the employer.

### EndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the party income ends.

### IncomeAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Required. The total amount of income the individual makes for a given period.

### IncomeFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the frequency of the party income.
-   **Possible values**:

    -   `Monthly`
    -   `Weekly`
    -   `Yearly`

### IncomeLossPercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage loss of income due to a change in the individual's employment status.

### IncomeStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the income.
-   **Possible values**:

    -   `Active`
    -   `Inactive`

### IncomeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. Specifies the type of income such as salary, commissions, rentals, and so on.
-   **Possible values**:

    -   `Commission`
    -   `Fees`
    -   `Rent`
    -   `Salary`

### JobTitle

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The job title of the individual receiving the income.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### ModificationReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for a change in an individual's employment status.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the party income.

### NetIncome

-   **Type**: currency
-   **Properties**: Create, Defaulted on create, Filter, Nillable, Sort, Update
-   **Description**: The amount made by an individual every month after deductions.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The Owner associated with the Party Income.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PartyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The Party associated with the Party Income.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Party
-   **Relationship Type**: Lookup
-   **Refers To**: Account, Contact

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the party income starts.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the party income.

    Valid value is `PublicSector` for Program and Benefit Management.

    Available in API version 60.0 and later.


### VerifiedBy

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who reviewed and approved the income record during the verification process.

    This field is a relationship field.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyIncomeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 62.0)

    - : Change events are available for the object.

- [PartyIncomeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PartyIncomeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [PartyIncomeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [PartyIncomeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

