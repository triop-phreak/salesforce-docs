---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e7efa1e5f27b819deaf0177a47b51a8af19f1df633e591e0dab3f8ef445209b
title: BillingAccountContact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-billingaccountcontact.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-billingaccountcontact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 025d22d7c257153540d975e05465770cfb42f1a91d9623e4b4a7bda66af439f7
products:
  - Energy and Utilities
---

# BillingAccountContact

Represents a junction between Billing Account objects and Contact objects. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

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
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the role of the Contact associated with the Billing Account.
-   **Possible values**:

    -   `Authorised Party`
    -   `Interested Party`

