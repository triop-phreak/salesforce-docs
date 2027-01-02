---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03cc9b42efe1ef81a9d84e1646c5054fddbfe55aa3f0d08e31b6ddfcfd5e5f71
title: ProviderOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-provideroffering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-provideroffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bc0bf33769f1c37bc85fd74ae08066c5e5aa9c8c1bfd45ab71fedd43f02f9d0
products:
  - Education
---

# ProviderOffering

Represents people or organizations associated with providing benefits to program participants. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Benefit associated with the Provider Offering.

    This field is a relationship field.

-   **Relationship Name**: Benefit
-   **Relationship Type**: Lookup
-   **Refers To**: Benefit

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact associated with the Provider Offering.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated string or number assigned to the Provider Offering.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the Provider Offering.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the provided Benefit.
-   **Possible values**:

    -   `Active`
    -   `PendingApproval`—Pending Approval

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderOfferingHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProviderOfferingOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ProviderOfferingShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

