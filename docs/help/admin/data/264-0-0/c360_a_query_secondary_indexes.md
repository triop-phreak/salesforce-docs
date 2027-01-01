---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efec40bac0765aa878576e3de739e149438a38261f559a850a7aa3dcc8ebc052
title: Optimize Queries with Secondary Indexes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_query_secondary_indexes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_query_secondary_indexes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c975755eb9b71bed5fdd6327ecc642576a661c76acd357ef21d964f26b6a150
description: When you create a secondary index on a data lake object (DLO) or materialized data model object (DMO), Data 360 quickly finds and returns data based on defined secondary field values. A secondary index improves performance and reduces credit usage.
products:
  - Data 360
release: "264"
---
# Optimize Queries with Secondary Indexes

When you create a secondary index on a data lake object (DLO) or materialized data model object (DMO), Data 360 quickly finds and returns data based on defined secondary field values. A secondary index improves performance and reduces credit usage.

Data 360 automatically indexes objects. For Profile and Other categories, the index is the primary key. For the Engagement category, the index is the Event Time Field. You can use a secondary index to filter and join data by using fields other than the primary key, which can improve query performance.

In Data 360, a secondary index is a batch data transform on the provided DLO or materialized DMO that adds the specified field as the new index.

Data 360 keeps each secondary index current by refreshing it on a schedule. Secondary index refreshes are incremental and only rebuild the portion of the index affected by changed data. You can choose how often each index refreshes to balance data freshness against cost.

## Use Cases and Best Practices

Consider this guidance when you create a secondary index.

- A secondary index can improve query speed for large DLOs or materialized DMOs that you frequently filter on a non-primary field.
- Secondary indexes work best for queries that filter on fields with many distinct values, where queries return nearly unique objects. For example, customer-id, phone number, email, or “Global ID” fields.
- Use a secondary index to quickly search a range of data in a large object. For example, use a secondary index to find customers in a defined zip code range.
- A secondary index can speed up queries on materialized DMOs, such as customer segments or aggregated metrics.
- You can create multiple secondary indexes on one DLO or DMO so that queries use the most efficient index.
- Because a DMO can map to multiple DLOs, a DMO query reads from every mapped DLO. For the best performance, create the secondary index on the mapped field in each DLO that is large enough to impact query speed. If you index only some of the mapped DLOs, the query still scans the DLOs that aren’t indexed.
- Consider packaging your secondary index configurations in [standard data kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&release=264.0.0&type=5 "Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.") for easy sharing and consistent configuration.

For information on credit usage, see [Billing Considerations for Secondary Indexes](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_secondary_index.htm&release=264.0.0&type=5 "Data 360 Secondary Indexes enable faster query performance and more efficient data retrieval with attributes other than the primary identifier. Use of secondary indexes impacts the consumption of credits used for billing in these usage types.").

## Secondary Indexes and SQL

- Data Model Object (DMO) queries that filter on a field mapped to a DLO or DMO secondary index field use the secondary index to improve query performance.
- In `WHERE` clauses (filters), secondary indexes only work with a direct match on the indexed field. The indexed field can’t be based on calculations, functions, or fuzzy patterns.
- When joining two large objects on a non-primary field, results improve when one of the objects has a small number of rows.
- When filtering on a secondary index and another field, use the `AND` clause. The secondary index narrows the result set before the other field is evaluated.

For query examples and detailed guidance on writing filters that use a secondary index, see [Filter Your Query Results](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/filter-query-results.html) in the Data 360 Query Guide.

## Limitations

Consider these limitations when you define your secondary indexes.

- Secondary indexes don’t support zero-copy Data 360 objects or unstructured DLOs.
- Secondary indexes don’t support DevOps data kits or managed packages.
- Only materialized DMOs (Derived, Bridge, or Transform types) support secondary indexes. Non-materialized DMOs (simple views without underlying physical tables) can’t be indexed.
- You can’t create a secondary index in a companion org. However, queries from a companion org to a DLO in the shared data space of the home org use the defined secondary index.
- By default, Data 360 refreshes secondary indexes daily. Secondary indexes work best on objects that update at most every 24 hours. For frequently updated objects, refreshing more often can increase cost without improving freshness, because a large portion of the index can be rebuilt on each refresh.

## Next Steps

- **[Billing Considerations for Secondary Indexes](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_secondary_index.htm&release=264.0.0&type=5)**  
    Data 360 Secondary Indexes enable faster query performance and more efficient data retrieval with attributes other than the primary identifier. Use of secondary indexes impacts the consumption of credits used for billing in these usage types.
- **[Create a Secondary Index](https://help.salesforce.com/s/articleView?id=data.c360_a_query_create_secondary_index.htm&release=264.0.0&type=5)**  
    Create secondary indexes in Data 360 to improve query performance and reduce credit usage on data lake objects (DLOs) or materialized data model objects (DMOs) by optimizing data retrieval beyond primary key fields.
- **[Schedule a Secondary Index Refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_secondary_index_refresh.htm&release=264.0.0&type=5)**  
    Set how often Data 360 refreshes a secondary index so that the index stays current with the underlying object. Choose a refresh frequency that keeps the index fresh enough for your queries without refreshing more often than your data changes.