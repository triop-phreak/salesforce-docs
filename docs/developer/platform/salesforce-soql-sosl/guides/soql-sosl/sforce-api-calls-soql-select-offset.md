---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb66a3eebce6226da3b8d9350c45f290d87f288290fdceea53a9d27fadb19b64
title: OFFSET
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-offset.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-offset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca8940698a13ebd32c92207f2c46b1699cf5dffff4c802cb4e2ade58a1e12208
products:
  - Salesforce Platform
---

# OFFSET

When expecting many records in a query’s results, you can display the results in multiple pages by using the `OFFSET` clause on a SOQL query. For example, you can use `OFFSET` to display records 51–75 and then jump to displaying records 301–350. Using `OFFSET` is an efficient way to handle large results sets.

Use `OFFSET` to specify a starting row in the result set returned by a query. Because the offset calculation is done on the server and only the result subset is returned, using `OFFSET` is more efficient than retrieving the full result set and then filtering the results locally. `OFFSET` is available in API version 24.0 and later.

```soql
SELECT fieldList
FROM objectType
[WHERE conditionExpression]
ORDER BY fieldOrderByList
LIMIT numberOfRowsToReturn
OFFSET numberOfRowsToSkip
```

As an example, if a SOQL query normally returned 100 rows, you could use `OFFSET 10` in your query to skip the first 10 rows. The result set for the example query would be a subset of the full result set, returning rows 11 through 110 of the full set.

```soql
SELECT Name
FROM Merchandise__c
WHERE Price__c > 5.0
ORDER BY Name
LIMIT 100
OFFSET 10
```

## Considerations When Using `OFFSET`

Here are a few points to consider when using `OFFSET` in your queries:

- The maximum offset is 2,000 rows. The response is based on the size and number of selected fields. Requesting an offset greater than 2,000 results in a `NUMBER_OUTSIDE_VALID_RANGE` error.
- The `OFFSET` clause is allowed in SOQL used in SOAP API, REST API, and Apex. It’s not allowed in SOQL used within Bulk APIs or Streaming API.
- `OFFSET` is intended to be used in a top-level query, and is not allowed in most subqueries, so the following query is invalid and returns a MALFORMED_QUERY error:

  ```soql
  SELECT Name, Id
  FROM Merchandise__c
  WHERE Id IN
     (
       SELECT Id
       FROM Discontinued_Merchandise__c
       LIMIT 100
       OFFSET 20
     )
  ORDER BY Name

  ```

  A subquery can use `OFFSET` only if the parent query has a `LIMIT 1` clause. The following query is a valid use of `OFFSET` in a subquery:

  ```soql
  SELECT Name, Id,
      (
          SELECT Name FROM Opportunities LIMIT 10 OFFSET 2
      )
  FROM Account
  ORDER BY Name
  LIMIT 1
  ```

  `OFFSET` cannot be used as a subquery in the `WHERE` clause, even if the parent query uses `LIMIT 1`.

  **note:** Using `OFFSET` in subqueries is a pilot feature that is subject to change in future releases, and is not intended for use in a production setting. There is no support associated with this pilot feature. For more information, contact Salesforce

- We recommend using an `ORDER BY` clause when you use `OFFSET` to ensure that the result set ordering is consistent. The row order of a result set that does not have an `ORDER BY` clause has a stable ordering, however the ordering key is subject to change and should not be relied on.
- We recommend using a `LIMIT` clause with `OFFSET` if you need to retrieve subsequent subsets of the same result set. For example, you could retrieve the first 100 rows of a query using the following:

  ```soql
  SELECT Name, Id
  FROM Merchandise__c
  ORDER BY Name
  LIMIT 100
  OFFSET 0
  ```

  You could then retrieve the next 100 rows, 101 through 201, using the following query:

  ```soql
  SELECT Name, Id
  FROM Merchandise__c
  ORDER BY Name
  LIMIT 100
  OFFSET 100
  ```

- `OFFSET` is applied to the result set returned at the time of the query. No server-side cursor and query locator are created to cache and find the full result set for future `OFFSET` queries. The page results may change if the underlying data is modified during multiple queries using `OFFSET` into the same result set. As an example, suppose that the following query normally returns a full result set of 50 rows, and the first 10 rows are skipped using an `OFFSET` clause:

  ```soql
  SELECT Name
  FROM Merchandise__c
  ORDER BY Name
  OFFSET 10
  ```

  After the query is run, 10 new rows are then inserted into Merchandise\_\_c with Name values that come early in the sort order. If the query is run again, with the same `OFFSET` value, a different set of rows is skipped. If you need to query multiple pages of records and consistently locate specific records in the database, use the [`queryMore()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_querymore.htm) call.

- Offsets are not intended to be used as a replacement for using [`queryMore()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_querymore.htm), given the maximum offset size and lack of a server-side cursor. Multiple queries with offsets into a large result set has a higher performance impact than using [`queryMore()`](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_querymore.htm) against a server-side cursor.
- When using `OFFSET`, only the first batch of records is returned for a given query. If you want to retrieve the next batch, you’ll need to re-execute the query with a higher offset value.
