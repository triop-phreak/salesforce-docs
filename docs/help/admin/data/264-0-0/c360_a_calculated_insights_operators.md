---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0afc0ef3ed4fb3d8ae5d3960581c5a002fad03beff5db579b1d608db91fb9658
title: Data 360 SQL Operators for Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_calculated_insights_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c47ed591b6d2921d6d39e17f80d386a96bebf75f7c90d3109e90d971ccb7a63
description: Calculated insights support these Data 360 SQL operators.
products:
  - Data 360
release: "264"
---
# Data 360 SQL Operators for Insights

Calculated insights support these Data 360 SQL operators.

Calculated insights support these Data 360 SQL operators. For the full syntax and examples for each operator, see its page in the [Data 360 SQL Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/data-cloud-sql-context.html). To rewrite a Legacy SQL calculated insight, see [Migrate Legacy SQL Calculated Insights to Data 360 SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_ci_legacy_sql_migration.htm&release=264.0.0&type=5 "Use the migration process and function mapping to rewrite a Legacy SQL calculated insight with Data 360 SQL.").

## Comparison Operators and Predicates

| Operator | Description |
| --- | --- |
| [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-operators.html) | Compare a value against another value and return a boolean result. |
| [BETWEEN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/between.html) | Tests whether a value falls within an inclusive range, returning a boolean result. |
| [IN and NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/in.html) | Compares an expression against a list of values, returning a boolean result. |
| [Null and Boolean Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/null-predicates.html) | Test for null values and boolean truth values. Unlike ordinary comparison operators, these predicates always return true or false, never null. |

## Logical Operators

| Operator | Description |
| --- | --- |
| [Logical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/logical.html) | `AND`, `OR`, and `NOT` combine boolean values using a three-valued logic system with true, false, and null. |

## Mathematical Operators

| Operator | Description |
| --- | --- |
| [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.html) | Perform arithmetic and bitwise calculations on numeric values. |

## String and Pattern Matching Operators

| Operator | Description |
| --- | --- |
| [String Concatenation Operator (||)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/concatenation-operator.html) | Concatenates two strings or a string and a non-string value, returning null if either operand is null. |
| [LIKE / ILIKE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/like.html) | Checks whether a string matches a specified pattern using wildcards. `LIKE` is case-sensitive; `ILIKE` is case-insensitive. |
| [Regular Expression Match Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regex-match.html) | Match strings against regular expression patterns. |