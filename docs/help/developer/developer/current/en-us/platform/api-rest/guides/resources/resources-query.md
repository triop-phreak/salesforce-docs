---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80157a690af48802fa5b0af616286ac9caf285a4fd963b567eb1ec6b0eca4748
title: Query
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-query.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cb893e23d25d26560c401c4795785690acba53ea0f3069449c63d7ee2f1083c
products:
  - Salesforce Platform
---

# Query

Runs the specified SOQL query.

When a SOQL query is executed, up to 2,000 records can be returned at a time in a synchronous request. However, to optimize performance, the returned batch can include fewer records than the limit or what's set in the request, based on the size and complexity of records queried. If the total number of results exceeds the limit or the requested number of results, the response contains the first batch of records, a `false` value for `done`, and a query locator. You can use the query locator with the [Query More Results](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query-more-results.md) resource to retrieve the next batch of records.

The response contains the total number of records returned by the Query request (`totalSize`), a boolean indicating whether there are no more results (`done`), the URI of the next set of records (`nextRecordsUrl`), and an array of query result records (`records`).

## Syntax

**URI:** `/services/data/vXX.X/query?q=query`

**Formats:** JSON, XML

**HTTP Method:** GET

**Authentication:** `Authorization: Bearer token`

**Parameters**

|Parameter|Description|
|---------|-----------|
|`q`|A SOQL query. To create a valid URI, replace spaces in the query string with a plus sign `+` or with `%20`. For example: `SELECT+Name+FROM+MyObject`. If the SOQL query string is invalid, a MALFORMED_QUERY response is returned.|

## Example

**Example Response Body**

```nolang
{
  "totalSize": 3222,
  "done": false,
  "nextRecordsUrl": "/services/data/v68.0/query/01gRO0000016PIAYA2-500",
  "records": [
    {
      "attributes": {
        "type": "Contact",
        "url": "/services/data/v68.0/sobjects/Contact/003RO0000035WQgYAM"
      },
      "Id": "003RO0000035WQgYAM",
      "Name": "John Smith"
    },
    ...
  ]
}
```

## Resources for Running SOQL Queries

-   For an example, see [Execute a SOQL Query.](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm)
-   To change the batch size, see [Query Options Header](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/headers_queryoptions.htm).
-   To get feedback on a query and a report by using the `explain` parameter, see [Get Feedback on Query Performance](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query_explain.htm).
-   For more information on SOQL in general, see the [SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm).


