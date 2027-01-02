---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5488ff9c58dfb077c2e6e5b8c2782a6129a3a24f66ac703d908ce5b8e2a6d165
title: PaymentCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-paymentcart.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-paymentcart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bf6eb2bbbd3046647a6aee91425237860e3030611736f23c8676a9216444021
products:
  - Public Sector
---

# PaymentCart

Represents a payment cart that collects payment items before processing. Use this object to group multiple payment items (such as invoices) together for batch payment processing. The cart tracks the total amount and processing status of the payment. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the account associated with the payment cart.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the contact associated with the payment cart.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A description of the payment cart. Maximum length is 5,000 characters.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferencedDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated name of the payment cart. Uses the format PC-{000000000}.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or queue that owns the payment cart.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The processing status of the payment cart.
-   **Default value**: `Draft`
-   **Possible values**:

    -   `Draft`
    -   `Failed`
    -   `Processing`
    -   `Succeeded`

### TotalAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount of all items in the payment cart. This is a roll-up summary field that calculates the SUM of PaymentCartItem.Amount.

    This field is a calculated field.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PaymentCartHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [PaymentCartOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [PaymentCartShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

