---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1155ce0b1d9c2e56dc930a92c25ca0329314c00f9d8a0bd580f9acfd538c7fbe
title: BillingAccountContact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/common-objects/sforce-api-objects-billingaccountcontact.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-billingaccountcontact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e42c234680213c6827f9de3e087adfb99739ae070589fc5330dccfbc30599ce5
products:
  - Industry Solutions
---

# BillingAccountContact

Represents a junction between Billing Account objects and Contact objects.  This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available with either CMERLMB2CAddOn license and Consumer Sales User permission set or CMERLMB2BAddOn license and CME Sales Features permission set.

## Fields

### BillingAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Billing Account associated with the Contact. This field is a relationship field.
-   **Relationship Name**: BillingAccount
-   **Refers To**: BillingAccount

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Contact associated with the Billing Account. This field is a relationship field.
-   **Relationship Name**: Contact
-   **Refers To**: Contact

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the relationship between the Contact and Billing Account was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the relationship between the Contact and Billing Account was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Contact associated with the Billing Account.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The Owner associated with the Contact. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RelationshipEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the relationship between the Contact and Billing Account ends.

### RelationshipStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the relationship between Contact and Billing Account starts.

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of the Contact associated with the Billing Account.
-   **Possible values**:

    -   `Authorised Party`
    -   `Financially Responsible Party`
    -   `Interested Party`
