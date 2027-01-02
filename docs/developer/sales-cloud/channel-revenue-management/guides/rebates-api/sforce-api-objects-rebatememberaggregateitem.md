---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40d931b69fec4a5ce71989a4daeb42e435cedfe3a501576182dd1145f7ec2100
title: RebateMemberAggregateItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/sforce-api-objects-rebatememberaggregateitem.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/sforce-api-objects-rebatememberaggregateitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: facce6c9316e69e5588eb9e2ee176330e339909216dbd2b484b5d274364b50af
products:
  - Sales Cloud
---

# RebateMemberAggregateItem

Represents a junction between a rebate member product aggregate and a transaction journal. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the rebate member aggregate item.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this object.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PriorTransactionAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The transaction amount of the associated transaction journal record that contributes to aggregation for the configured prior period.

### PriorTransactionQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The transaction quantity of the associated transaction journal record that contributes to aggregation for the configured prior period.

### RebateAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rebate amount for the associated transaction journal record.

### RebateMemberProductAggregateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rebate member product aggregate record associated with the transaction journal record.

    This is a relationship field.

-   **Relationship Name**: RebateMemberProductAggregate
-   **Relationship Type**: Lookup
-   **Refers To**: RebateMemberProductAggregate

### TransactionAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The transaction amount for the transaction journal record associated with the aggregate item record.

### TransactionJournalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The transaction journal associated with the rebate aggregated transaction journal record.

    This is a relationship field.

-   **Relationship Name**: TransactionJournal
-   **Relationship Type**: Lookup
-   **Refers To**: TransactionJournal

### TransactionQuantity

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The transaction quantity of the associated transaction journal record.

