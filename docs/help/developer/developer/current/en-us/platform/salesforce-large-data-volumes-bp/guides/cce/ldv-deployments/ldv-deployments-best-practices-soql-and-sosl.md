---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d11741e9382ba370ac76619149944f523dc44739c804ad5fffe45a0fd43600e2
title: SOQL and SOSL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-best-practices-soql-and-sosl.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-soql-and-sosl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c84dcc35d4dd9143d8fae123ab3c764b27d99e8f5d79f1a0365cd01a9faccbed
products:
  - Salesforce Platform
---

# SOQL and SOSL

|GOAL|Best Practice|
|----|-------------|
|Allow indexed searches when SOQL queries with multiple `WHERE` filters can’t use indexes|Decompose the query. If you use two indexed fields joined by an `OR` in the `WHERE` clause, your search results can exceed the index threshold. Break the query into two queries and join the results.|
|Avoid querying on formula fields, which are computed in real time|If you have to query on formula fields, use formulas. Avoid filtering with formula fields that contain dynamic, non-deterministic references. See [Standard and Custom Indexed Fields](https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-infrastructure-indexes.md#standard-and-custom-indexed-fields).|
|Use the most appropriate language, SOQL or SOSL, for a given search|See [Using SOQL and SOSL](https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-using-soql-and-sosl.md).|
|Execute queries with null values in a `WHERE` filter for picklists or foreign key fields|Use values such as `NA` to replace `NULLS` options. (See [Using SOQL and SOSL](https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-using-soql-and-sosl.md).)|
|Design efficient custom query and search user interfaces|Use SOQL and SOSL where appropriate, keep queries focused, and minimize the amount of data being queried or searched. (See [Using SOQL and SOSL](https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-using-soql-and-sosl.md).)|
|Build efficient SOQL and SOSL queries|Use filters and specific terms in your queries. For SOQL:<ul><li>Use selective filters, which reduce the number of rows the Query Optimizer has to scan. For example, use filters that reference indexed fields and fields that have a wider range of possible values. If filters aren’t selective, the optimizer doesn’t use indexed columns.</li><li>When filtering on `FirstName` and `LastName`, use the `Name` field instead. For example, `Select id, Email from Lead where Name=’Sam Kennedy’`</li><li>Avoid negative filters. For example, `status !=’failed’` or `status != NULL`</li><li>Use `IN` instead of a large list of `OR` statements. For example, `id in (‘001xxx’,‘001xxy’, ‘001xxz’)`.</li><li>Avoid cross-object reference formula fields. Don’t filter on these objects. They aren’t indexable.</li></ul> For SOSL: <ul><li>For SOSL, selective filters reduce the number of irrelevant results. If the filters aren’t selective and there are search terms matches for more than 2,000 records, results can be impacted by [search crowding](https://help.salesforce.com/s/articleView?id=ai.search_crowding_considerations.htm&type=5).</li><li>Don’t index custom objects that you don’t want searched. It adds to the number of records available to search, which can lead to search crowding.</li><li>Filter out objects you don’t want searched.</li><li>Use specific search terms.</li><li>Use targeted search groups. Search groups include NAME, EMAIL, and PHONE fields. For example, ` FIND ‘Avery Smith’ IN NAME FIELDS RETURNING Account(Id,Name), Lead(Id,Name)`</li></ul>|
|Avoid timeouts on large SOQL queries|Tune the SOQL query, reducing query scope, and using selective filters. Consider using Bulk API 2.0 with [Bulk API 2.0 Query](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/query_bulk_api_2_0.htm). If you’ve used the previous suggestions and still get timeouts, consider adding a [LIMIT clause](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_limit.htm) (starting with 100,000 records) to your queries. If using batch Apex for your queries, use chaining to get sets of records (using LIMIT) or consider [moving filter logic to the execute method](https://developer.salesforce.com/blogs/engineering/2013/02/force-com-batch-apex-and-large-data-volumes.html).|

