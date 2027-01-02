---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6115f4e58373f420d1b6b7df4a1ed8774b68cf6d51a6da8b2d46df747135e95
title: EntpDeal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-entpdeal.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-entpdeal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2cace88deca61b5e3de9fb100e6e723a89f8204e7d4c02ac746700ce54600a6
products:
  - Revenue Cloud
---

# EntpDeal

Represents an enterprise deal, which is a large, multi-stage sales agreement with a customer. Use this object to track an enterprise deal from discovery through fulfillment, including its stage, owner, primary account, and total amount.

## Version

This object is available in API version 69.0 and later. 

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The Enterprise Deals feature is available only in orgs where Salesforce has turned it on. This object isn’t available in other orgs.

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code of the currency for the deal.
-   **Default value**: `USD`
-   **Possible values**:

    -   `AUD`—Australian Dollar
    -   `CAD`—Canadian Dollar
    -   `CHF`—Swiss Franc
    -   `EUR`—Euro
    -   `GBP`—British Pound
    -   `JPY`—Japanese Yen
    -   `USD`—U.S. Dollar

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the current user last viewed this record or list view. If this value is null, the user might have accessed this record only by referencing it, for example from a related record, and not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the enterprise deal.

### Number

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, Sort
-   **Description**: The unique number that Salesforce assigns to the deal.

### OriginatingDealId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of another deal that this deal points to. How you use this field is up to you. This field is a relationship field.
-   **Relationship Name**: OriginatingDeal
-   **Refers To**: EntpDeal

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or group that owns the deal. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PrimaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the primary account that the deal is with. This field is a relationship field.
-   **Relationship Name**: PrimaryAccount
-   **Refers To**: Account

### Stage

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The stage that the deal is in. You can edit these picklist values to fit your sales process. The values that Salesforce provides are: `Amendment & Drawdown` `Discovery & Inception` `Execution` `Fulfillment & Rollout` `Negotiation & Contracting` `Solution Modeling`
-   **Default value**: `Discovery & Inception`

### StartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the deal starts.

### Summary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A summary of the deal.

### Total_Amount__c

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total value of the deal. This value is the sum of the grand totals of all quotes on the deal, except rejected and denied quotes. Salesforce converts the sum to the currency of the deal.

