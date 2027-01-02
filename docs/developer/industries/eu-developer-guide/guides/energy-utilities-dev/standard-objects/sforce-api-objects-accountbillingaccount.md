---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 008c9d9aef729a97640442055e6d225b72ca68b136ba5474b6d8f62a8a3f7f29
title: AccountBillingAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-accountbillingaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-accountbillingaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f31c507bb4b4cf8bd06f5f1fbc5fee2ce25aea820a1f103a8aef5a8ec4bf138
products:
  - Energy and Utilities
---

# AccountBillingAccount

Represents a junction between Account objects and Billing Account objects. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Account associated with the Billing Account. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Master-detail
-   **Refers To**: Account (the master object)

### BillingAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Billing Account associated with the Account. This field is a relationship field.
-   **Relationship Name**: BillingAccount
-   **Refers To**: BillingAccount

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the relationship between the Account and Billing Account ends.

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of the Account associated with the Billing Account.
-   **Default value**: `Financially Responsible Party`
-   **Possible values**:

    -   `Authorised Party`—Authorized Party
    -   `Financially Responsible Party`
    -   `Interested Party`

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the relationship between Account and Billing Account starts.

