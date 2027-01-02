---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dd9c455f9b1954ae4369a2266bd6ce999809d8c7bc3cb53ea7df6d033a42586
title: AccountBillingAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/common-objects/sforce-api-objects-accountbillingaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-accountbillingaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 526ac733e387644178f6a6f2e967dd13bb091e7a8a96ea9af77536aaaa902421
products:
  - Industry Solutions
---

# AccountBillingAccount

Represents a junction between Account objects and Billing Account objects. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available with either CMERLMB2CAddOn license and Consumer Sales User permission set or CMERLMB2BAddOn license and CME Sales Features permission set.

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

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the relationship between the Account and Billing Account was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the relationship between the Account and Billing Account was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Account associated with the Billing Account.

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
