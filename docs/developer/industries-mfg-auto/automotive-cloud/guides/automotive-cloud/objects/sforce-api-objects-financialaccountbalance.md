---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81ca77114ae8d008cea11c927fa3c771dd15c6dedeaec4de5240031fed9cc73d
title: FinancialAccountBalance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-financialaccountbalance.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountbalance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 560782973513e63e1bc1e16ed7bece8202e9984894a5994747d761bd279db1ef
products:
  - Automotive
---

# FinancialAccountBalance

Represents the details about a financial account balance. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Vehicle and Asset Finance must be enabled.

## Fields

### `Amount`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The balance amount in the financial account.

### `BalanceAsOfDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Timestamp for when the balance was last retrieved from an external data source.

### `FinancialAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Financial account related to the balance. This field is a relationship field.
-   **Relationship Name**: FinancialAccount
-   **Relationship Type**: Lookup
-   **Refers To**: FinancialAccount

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user iewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `SourceSystemIdentifier`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identifier of this record in an external system.

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of balance in the financial account. Possible values are: `Available Credit`, `Current Posted Balance`, `Lease Balance`, `Principal Balance`, or `Total Balance`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [FinancialAccountBalanceChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [FinancialAccountBalanceFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [FinancialAccountBalanceHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [FinancialAccountBalanceOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [FinancialAccountBalanceShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

