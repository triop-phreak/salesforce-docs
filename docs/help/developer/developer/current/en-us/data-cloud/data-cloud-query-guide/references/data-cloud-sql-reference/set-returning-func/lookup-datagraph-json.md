---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3eb14b8bca69de890a1926681f91dc9bafbd2ed650914791e05b4443b79369d
title: LOOKUP_DATAGRAPH_JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/set-returning-func/lookup-datagraph-json.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lookup-datagraph-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d00a4e2b8faede436c60178f0f1dced05b7ced553025eac2e1bbedca76e434bd
products:
  - Data 360
---

# `LOOKUP_DATAGRAPH_JSON`

**Applies to:** ✅ Data 360 SQL ❌ Data 360 Apps ❌ Tableau Hyper API

Retrieves multiple data graph JSON records in a single operation by passing a data graph name. Use `lookup_datagraph_json` to perform bulk data graph lookups without making sequential API calls.

## Syntax

```sql
SELECT * FROM lookup_datagraph_json(data_graph => "<data_graph_name>", [, ids => ARRAY['<root_data_graph_id>', ...]] [, kq_ids => ARRAY['<key_qualifier_id>', ...]] live_lookup => <boolean>);
```

## Arguments

### Required

-   `data_graph`: The logical name of the data graph, expressed as an identifier. For example, `"IndividualSalesDG"`.
-   `live_lookup`: Specifies whether to retrieve precalculated or latest data graph data. Precalculated data is prepared before you query it. Set to `false` to retrieve precalculated data. Set to `true` to retrieve the latest data from the data graph. Real-time data graphs don't support live lookup.

### Optional

-   `ids`: An array of root data graph IDs. Provide multiple IDs to retrieve multiple data graph records in one query. If you omit `ids`, the function retrieves all records from the data graph.
-   `kq_ids`: An array of data graph key qualifier IDs that correspond to the IDs in `ids`.

## Returns

Returns a table with these columns:

-   `id__c`: The root data graph ID.
-   `kq_id__c`: The key qualifier ID.
-   `json_blob__c`: Structured JSON data graph record.

## Considerations

-   `LOOKUP_DATAGRAPH_JSON` is a set-returning function. Use it in the `FROM` clause of a query.
-   The function applies [data graph governance](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_granular_gov.htm&type=5) during SQL translation. Run the query in an execution context with access to the requested data graph data.
-   Real-time data graphs don't support live lookup. For real-time data graphs, the function retrieves data from the lake-backed path.
-   Query API pagination applies to the returned rows. For more information about pagination, see [Query API V3 Best Practices](https://developer.salesforce.com/docs/data/data-cloud-query-guide/data-cloud-query-api-reference/query-services/c360a-api-queryservices-overview.md#best-practices).

## Use Cases

-   **Bulk personalization:** Retrieve data graph records for personalized email campaigns or journey orchestration without making sequential API calls.
-   **Batch processing:** Retrieve data graph records for batch processing or downstream exports.
-   **Reporting and analysis:** Query data graph JSON for reporting and analysis.
-   **Complete graph retrieval:** Retrieve all records from a precalculated data graph when you don't provide an ID list.

## Examples

### Retrieve the Latest Data Graph Data

Use the `live_lookup` parameter to query the latest data graph data instead of precalculated data graphs.

```sql
SELECT id__c, jsonBlob__c
FROM lookup_datagraph_json(
  dg => 'CustomerProfile',
  ids => ARRAY['001Hn00001hJKLmIAO', '001Hn00001hJKLnIAO'],
  live_lookup => true
);
```

### Retrieve Multiple Records by Root ID

Retrieve two precalculated data graph records in one query.

```sql
SELECT *
FROM lookup_datagraph_json(
  data_graph => "IndividualSalesDG",
  ids => ARRAY['123', '124'],
  live_lookup => false
);
```

### Retrieve Data Graph Records Without an ID List

Omit `ids` to retrieve all records from a precalculated data graph.

```sql
SELECT *
FROM lookup_datagraph_json(
  data_graph => "IndividualSalesDG",
  live_lookup => false
);
```

## Related Documentation

-   [Query Data Graph Data](https://developer.salesforce.com/docs/data/data-cloud-query-guide/data-cloud-query-api-reference/data-graph/c360a-api-data-graphs-overview.md)
-   [Set Returning Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-functions.md)
-   [`FROM` Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-from.md)
-   [Query API V3](https://developer.salesforce.com/docs/data/data-cloud-query-guide/data-cloud-query-api-reference/query-services/c360a-api-queryservices-overview.md)
