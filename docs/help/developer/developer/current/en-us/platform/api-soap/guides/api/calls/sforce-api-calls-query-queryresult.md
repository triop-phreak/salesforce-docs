---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 658584a62830f552a23e810f782df821a7e3b1afe38d26b3d72e0d2e166f7743
title: QueryResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-query-queryresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe316b504b3fcb41d67d96b9ab7dd0da8648e2292817041a2e2678a922400bb3
products:
  - Salesforce Platform
---

# QueryResult

A read-only SObject that contains query results and additional data about the query, returned in response to a `query()` or `queryMore()` call.

QueryResult only returns responses to queries that don't use an [aggregate function](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_agg_functions.htm), such as `MAX()`. For queries with an aggregate function, results are returned in [AggregateResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-aggregateresult.md).

The QueryResult object has these properties.

| Name           | Type                                                   | Description                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queryLocator` | [QueryLocator](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-querylocator.md) | Points to a server-side cursor in the database. Tracks the current processing location in the query results set and indicates the location of additional results, A query locator is a specialized string, similar to an ID, and is 18 characters long and begins with the prefix `0r8`. Used in [`queryMore()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-querymore.md) for retrieving subsequent sets of objects from the query results, if needed. |
| `done`         | boolean                                                | Indicates whether additional rows must be retrieved from the query results (`false`) using [`queryMore()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-querymore.md), or not (`true`). Use this value as a loop condition while iterating through the query results.                                                                                                                                                                                    |
| `records`      | sObject[]                                              | Array of [sObjects](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) representing individual objects of the specified object and containing data defined in the field list specified in the [queryString](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query.md).                                                                                                                                                                                 |
| `size`         | int                                                    | Total number of rows retrieved in the query. Use this value to determine whether the query retrieved any rows (size > 0) or not (size = 0). Querying external objects is supported, but an external data source doesn’t provide a count of the number of rows retrieved. When the number of rows retrieved from an external data source is unknown, the value is automatically set to size = -1.                             |
