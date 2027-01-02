---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f2b6d864e3dc05b502a78125db69fc2e6ecd403adebf12dc0f55b1bade2432c
title: Subquery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-subquery.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-subquery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf8131a0296dca52bfcd5883b08809d4cd404fedb7cbd787643034058a249f5f
products:
  - CRM Analytics
---

# Subquery

A subquery is a query that is nested inside a `SELECT` statement. Nesting queries allows you to perform multi-step operations.

A subquery follows this syntax.

```nolang
SELECT field
FROM ( SELECT_STATEMENT || UNION_ALL )
```

To pass fields to a math or string function in a subquery, include it in the outer query’s `WHERE` clause. If you use it in the innermost query, SQL throws an error.

## Simple Example

This query returns the sum of all profits and the max profit value from the Superstore dataset where all the profits are greater than zero. Values greater than zero mean that no losses are reflected in the results.

```nolang
SELECT d.sumProfit, maxProfit
FROM (
   SELECT SUM(Profit) as sumProfit, MAX(Profit) as maxProfit
   FROM (
       SELECT Profit
       FROM "Superstore"
       WHERE Profit > 0
       )
   ) as d;
```

CRM Analytics first runs the innermost query: `SELECT Profit FROM "Superstore" WHERE Profit > 0`.

The output from this query becomes the dataset on which the outer query operates.

```nolang
SELECT SUM(Profit) as sumProfit, MAX(Profit) as maxProfit
FROM (INNERMOST QUERY);
```

Optionally, you can refer to an inner query by its alias, if you choose to use one. In the outermost query, you can refer to `sumProfit` as `d.sumProfit`, as shown in the example, or you can refer to it simply as `sumProfit`.

```nolang
SELECT d.sumProfit, maxProfit FROM (NESTED SUBQUERIES as d);
```

| sumProfit  | maxProfit |
| ---------- | --------- |
| 442,649.60 | 8,399.98  |

## Subqueries with UNION ALL

The `UNION ALL` operator combines the results of two datasets into one. It doesn't remove any duplicate rows. This example includes `UNION ALL` after a subquery.

The first part of this example, up to the `UNION ALL` statement, returns the total profit and the maximum profit values from the Superstore dataset. After the `UNION ALL` statement, the query returns the total and maximum profit values from the ClearanceSales dataset. Note that ClearanceSales is intended for example purposes only.

```nolang
SELECT d.sumProfit as total, maxProfit as max_profit
   FROM (
       SELECT SUM(Profit) as sumProfit, MAX(Profit) as maxProfit
       FROM (
           SELECT Profit
           FROM "Superstore"
           WHERE Profit > 0
           )
       ) as d
UNION ALL (
   SELECT SUM("Profit") as total, MAX("Profit") as max_profit
   FROM "ClearanceSales"
   GROUP BY ()
)
```

| total      | max_profit |
| ---------- | ---------- |
| 442,649.60 | 8,399.98   |
| 286,397.02 | 4,519.50   |

You can also include `UNION ALL` within a subquery. This example finds all the names in the Superstore and Opportunity datasets that contain "an." The outer query then filters for names that have counts over 30 and returns that subset of results.

```nolang
SELECT Customer_Name as "name", "count"
FROM (
   (SELECT Customer_Name, count(*) as "count"
   FROM "Superstore"
   WHERE Customer_Name LIKE '%an%'
   GROUP BY Customer_Name
) UNION ALL (
   SELECT User_Name as "name", count(*) as "count" FROM "Opportunity" WHERE User_Name LIKE '%an%' GROUP BY User_Name
   )
) WHERE "count" > 30
```

| name             | count |
| ---------------- | ----- |
| Emily Phan       | 31    |
| Jonathan Doherty | 32    |
| Matt Abelman     | 34    |
| Han Solo         | 654   |
| Indiana Jones    | 583   |
