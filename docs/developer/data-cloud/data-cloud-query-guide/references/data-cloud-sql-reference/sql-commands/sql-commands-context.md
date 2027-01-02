---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb9b35e43c69feb0946a2476df7765124683563b1fd66fd5bc53247b300487c0
title: Data 360 SQL Syntax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/sql-commands/sql-commands-context.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sql-commands-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0936a8e4453c1edb9361277e0bec0abd10a74ced191364f4ab6f82c23425d9b1
products:
  - Data 360
---
# Data 360 SQL Syntax

This section describes the standard syntax for creating Data 360 SQL statements and the syntax for the read-only statements available in Data 360 and Tableau Hyper API.

- [SQL Language Elements](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/syntax.md) - General rules for SQL tokens, identifiers, and literals.
- [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select.md) - Retrieves data using clauses such as:
  - [WITH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-with.md) - Defines reusable subqueries, including recursive queries.
  - [SELECT List](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-list.md) - Chooses the expressions and columns to return.
  - [FROM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-from.md) - Specifies source tables, subqueries, and joins.
  - [GROUP BY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-group-by.md) - Groups rows for aggregate calculations.
  - [WINDOW](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-window.md) - Defines partitions and frames for window functions.
  - [UNION, INTERSECT, and EXCEPT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-union.md) - Combines the results of queries.
  - [ORDER BY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-order.md) - Sorts the result rows.
  - [LIMIT, FETCH, and OFFSET](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/select-limit-offset.md) - Limits or skips result rows.
- [VALUES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/values.md) - Provides rows directly in a SQL query.
- [Lambda Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/lambda-expressions.md) - Defines anonymous functions for operations such as [ARRAY_TRANSFORM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/array-func/array-transform.md).
