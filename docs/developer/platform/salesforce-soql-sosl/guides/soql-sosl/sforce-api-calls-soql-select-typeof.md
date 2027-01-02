---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e27eef2d2838f938d5119044762cfa965f832f2b65bda728642ce6b54baa92d
title: TYPEOF
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-select-typeof.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-typeof.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eea08b461a76b78ce77042722953dfed8fe339295d33fecc706a0bca360888f
products:
  - Salesforce Platform
---

# TYPEOF

`TYPEOF` is an optional clause that can be used in a `SELECT` statement of a SOQL query when you’re querying data that contains polymorphic relationships. A `TYPEOF` expression specifies a set of fields to select that depend on the runtime type of the polymorphic reference.

`TYPEOF` is available in API version 46.0 and later. It is also available in earlier versions as part of a Developer Preview of the SOQL Polymorphism feature.

```soql
[TYPEOF typeOfField
        {WHEN whenObjectType THEN whenFieldList}[...]
        [ELSE elseFieldList]
    END][...]

```

If you need to query multiple polymorphic relationship fields, you can use more than one `TYPEOF` expression in a single `SELECT` statement.

You can provide as many `WHEN` clauses as needed, one per object type. The `ELSE` clause is optional and used if the object type for the polymorphic relationship field in the current record doesn’t match any of the object types in the provided `WHEN` clauses. The syntax specific to `TYPEOF` is as follows.

| Syntax           | Description                                                                                                                                                                                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typeOfField`    | A polymorphic relationship field in `objectType` or a polymorphic field in a parent of `objectType` that can reference multiple object types. `typeOfField` cannot reference a relationship field that is also referenced in the `fieldList` of a `SELECT` statement.                                                        |
| `whenObjectType` | An object type for the given `WHEN` clause. When the `SELECT` statement runs, each object type associated with the polymorphic relationship field specified in the `typeOfField` expression is checked for a matching object type in a `WHEN` clause.                                                                        |
| `whenFieldList`  | A list of one or more fields, separated by commas, that you want to retrieve from the specified `whenObjectType`. These are fields in the referenced object type or paths to related object fields, not fields in the primary object type for the `SELECT` statement.                                                        |
| `elseFieldList`  | A list of one or more fields, separated by commas, that you want to retrieve if none of the `WHEN` clauses match the object type associated with the polymorphic relationship field specified in `typeOfField`. This list may only contain fields valid for the Name object type, or paths to related object fields in Name. |

Note the following considerations for using `TYPEOF`:

- `TYPEOF` can’t be used with a relationship field whose `namePointing` attribute is false.
- `TYPEOF` can’t be used with a relationship field whose `relationshipName` attribute is false.
- `TYPEOF` is only allowed in the `SELECT` clause of a query. You can filter on the object type of a polymorphic relationship using the `Type` qualifier in a `WHERE` clause. For details, see [Filter on Polymorphic Relationship Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-filtering-polymorphic-relationships.md).
- `TYPEOF` isn’t allowed in queries that don’t return objects, such as [`COUNT()`](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-agg-functions.md) .
- `TYPEOF` can’t be used in SOQL queries that are the basis of [Streaming API PushTopics](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/pushtopic_events_intro.htm).
- `TYPEOF` can’t be used in SOQL used in Bulk API.
- `TYPEOF` expressions can’t be nested. For example, you can’t use `TYPEOF` inside the `WHEN` clause of another `TYPEOF` expression.
- `TYPEOF` isn’t allowed in the `SELECT` clause of a [semi-join query](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-comparisonoperators.md#semi-joins-with-in-and-anti-joins-with-not-in). You can use `TYPEOF` in the `SELECT` clause of an outer query that contains semi-join queries. The following example is not valid because `TYPEOF` is used in the semi-join query:

  ```soql
  SELECT Name FROM Account
  WHERE CreatedById IN
      (
      SELECT
          TYPEOF Owner
              WHEN User THEN Id
              WHEN Group THEN CreatedById
          END
      FROM CASE
      )
  ```

  The following example is valid because `TYPEOF` is only used in the outer `SELECT` clause:

  ```soql
  SELECT
      TYPEOF What
          WHEN Account THEN Phone
          ELSE Name
      END
  FROM Event
  WHERE CreatedById IN
      (
      SELECT CreatedById
      FROM Case
      )
  ```

- `TYPEOF` can’t be used in queries with functions in the `SELECT` clause. The following example is not valid because the `TYPEOF` includes the `FORMAT` function.

  ```soql
  SELECT
   TYPEOF What
    WHEN Account THEN Id, FORMAT(LastModifiedDate) LastModifiedDate__f
    WHEN Opportunity THEN Id
   END
  FROM Task
  ```

  Instead, run the same query without functions to retrieve a list of IDs.

  ```soql
  SELECT
      TYPEOF What
          WHEN Account THEN Id, LastModifiedDate
          WHEN Opportunity THEN Id
      END
  FROM Task
  ```

  Then, run a second query with functions on the resulting ID list.

  ```soql
  SELECT
      FORMAT(LastModifiedDate) LastModifiedDate__f
  FROM Account
  WHERE Id in RetrievedIdList
  ```

- `TYPEOF` can’t be used in queries with [`GROUP BY`](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-groupby.md), [`GROUP BY ROLLUP`](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-groupby-rollup.md), [`GROUP BY CUBE`](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-groupby-cube.md), and [`HAVING`](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-having.md).

The following example selects specific fields depending on whether the `What` field of an Event references an Account or Opportunity.

```soql
SELECT
  TYPEOF What
    WHEN Account THEN Phone, NumberOfEmployees
    WHEN Opportunity THEN Amount, CloseDate
    ELSE Name, Email
  END
FROM Event
```

See [Understanding Relationship Fields and Polymorphic Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-polymorph-keys.md#understanding-relationship-fields-and-polymorphic-fields) for details on polymorphic relationships, and more examples of `TYPEOF`.
