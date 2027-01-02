---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1938486d4ef3c2965782cc5176c16d7fa776610f2d5a6daa5f9302ed8091338
title: Indexes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-infrastructure-indexes.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-indexes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ff70b11cc02523ca8156b96a2e989069945f6029673e5d3554c65d3781b53d9
products:
  - Salesforce Platform
---

# Indexes

Salesforce supports custom indexes to speed up queries. The query optimizer evaluates each index against record-distribution thresholds to decide whether using it makes the query faster.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

You can create custom indexes by contacting Salesforce Customer Support or by deploying a custom index XML file via the [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).

**note:** The custom indexes that Salesforce Customer Support creates in your production environment are copied to all sandboxes that you create from that production environment.

The platform maintains indexes on the following fields for most objects.

-   `RecordTypeId`
-   `Division`
-   `CreatedDate`
-   `Systemmodstamp` (`LastModifiedDate`)
-   `Name`
-   `Email` (for contacts and leads)
-   Foreign key relationships (lookups and master-detail)
-   The unique Salesforce record ID, which is the primary key for each object

Salesforce also supports custom indexes on custom fields, except for text areas (long), text areas (rich), non-deterministic formula fields, and encrypted text fields.

External IDs cause an index to be created on that field. The query optimizer then considers those fields.

You can create External IDs only on the following fields.

-   `Auto Number`
-   `Email`
-   `Number`
-   `Text`

To create custom indexes for other field types, including standard fields, contact Salesforce Customer Support.

## Index Tables

The Salesforce multitenant architecture makes the underlying data table for custom fields unsuitable for indexing. To overcome this limitation, the platform creates an index table that contains a copy of the data, along with information about the data types.

![Index table and copy of data](https://developer.salesforce.com/media/salesforce-large-data-volumes-bp/ldv_deployments_index_table.png)

The platform builds a standard database index on this index table. The index table places upper limits on the number of records that an indexed search can effectively return.

By default, the index tables don’t include records that are null (records with empty values). You can work with Salesforce Customer Support to create custom indexes that include null rows. Even if you already have custom indexes on your custom fields, you must explicitly enable and rebuild them to get the empty-value rows indexed.

## Standard and Custom Indexed Fields

The query optimizer maintains a table containing statistics about the distribution of data in each index. It uses this table to perform pre-queries to determine whether using the index can speed up the query.

For example, assume that the Account object has a field called `Account_Type`—which can take the value `Large`, `Medium`, or `Small`—and that the field has a custom index.

For example, Salesforce generates a query like:

```soql
SELECT *
FROM Account
WHERE Account_Type__c = 'Large'
```

The query optimizer performs a pre-query to its internal statistics table to determine the number of records with `Large` in the `Account_Type` field. If this number exceeds 10% of the first million records and less than 5% of additional records, the query is not likely to use the custom index.

The query optimizer determines what an index is used with.

- Standard Indexed Fields

    - : Used if the filter matches less than 30% of the first million records and less than 15% of additional records.

      For example, a standard index is used if:

      -   A query is executed against a table with 2 million records, and the filter matches 450,000 or fewer records.
      -   A query is executed against a table with 5 million records, and the filter matches 900,000 or fewer records.

- Custom Indexed Fields

    - : Used if the filter matches less than 10% of the first million records and less than 5% of additional records.

      For example, a custom index is used if:

      -   A query is executed against a table with 500,000 records, and the filter matches 50,000 or fewer records.
      -   A query is executed against a table with 5 million records, and the filter matches 300,000 or fewer records.

If the criteria for an indexed field aren’t met, only that index is excluded from the query. If they are in the `WHERE` clause and meet the thresholds for records, other indexes are sometimes used.

The query optimizer uses similar considerations to determine whether to use indexes when the `WHERE` clause contains `AND`, `OR`, or `LIKE`.

-   For `AND`, the query optimizer uses the indexes unless one of them returns more than 20% of the object’s records.
-   For `OR`, the query optimizer uses the indexes unless they all return more than 10% of the object’s records.

    **note:** All fields in the `OR` clause must be indexed for any index to be used.

-   For `LIKE`, the query optimizer doesn’t use its internal statistics table. Instead, it samples up to 100,000 records of actual data to decide whether to use the custom index.

Custom indexes can be created on deterministic formula fields. Because some values vary over time or change when a transaction updates a related entity, the platform can’t index non-deterministic formulas.

Here are examples of things that make formula fields non-deterministic.

Non-deterministic formula fields can:

-   Reference other entities (like fields accessible through lookup fields)
-   Include other formula fields that span over other entities
-   Use dynamic date and time functions (for example, `TODAY` and `NOW`)

These formula fields are also considered non-deterministic

-   Owner, autonumber, divisions, or audit fields (except for `CreatedDate` and `CreatedByID` fields

    -   References to fields that Lightning Platform can’t index
    -   Multi-select picklists
    -   Currency fields in a multicurrency organization
    -   Long text area fields
    -   Binary fields (blob, file, or encrypted text)
-   Standard fields with special functionalities

    -   Opportunity: `Amount`, `TotalOpportunityQuantity`, `ExpectedRevenue`, `IsClosed`, `IsWon`
    -   Case: `ClosedDate`, `IsClosed`
    -   Product: `ProductFamily`, `IsActive`, `IsArchived`
    -   Solution: `Status`
    -   Lead: `Status`
    -   Activity: `Subject`, `TaskStatus`, `TaskPriority`

**note:** If the formula is modified after the index is created, the index is rebuilt.

Cross-object indexes are typically used if specified using the cross-object notation, as they are in the following example.

```soql
SELECT Id
FROM Score__c
WHERE CrossObject1__r.CrossObject2__r.IndexedField__c
```

You can use this approach to replace formula fields that can’t be custom-indexed because they reference other objects. As long as the referenced field is indexed, the cross-object notation can have multiple levels.

## Two-Column Custom Indexes

Two-column custom indexes are a specialized feature of the Salesforce platform. They’re useful for list views and situations where you want to use one field to select records to display and another field to sort them. For example, an Account list view that selects by `State` and sorts by `City` can use a two-column index with `State` in the first column and `City` in the second.

When a combination of two fields is a common filter in the query string, two-column indexes typically help you sort and display records. For example, for the following SOQL, which appears in pseudo code, a two-column index on `f1__c,f2__c` is more efficient than single indexes on `f1__c and f2__c`.

```soql
SELECT Name
FROM Account
WHERE f1__c = 'foo'
     AND f2__c = 'bar'
```

**note:** Two-column indexes are subject to the same restrictions as single-column indexes, with one exception. Two-column indexes can have nulls in the second column, whereas single-column indexes can’t unless Salesforce Customer Support explicitly enabled the option to include nulls.

