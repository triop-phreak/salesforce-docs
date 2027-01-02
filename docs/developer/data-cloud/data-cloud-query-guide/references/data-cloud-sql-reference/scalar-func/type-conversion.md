---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eb5189c526b6e05978b620ec602cbf32a571a09b4ef6d12cb7de38d14b0398c
title: Type Conversions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/type-conversion.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/type-conversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 169be086fd6abd2081cb85cd2381a13ad8d4973f0c619506d7e18199e5aeca6f
products:
  - Data 360
---

# Type Conversions

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

You can convert from one data type to another using `CAST` or `TRY_CAST`.

```sql
CAST (<expression> AS <type>)
<expression>::<type>
TRY_CAST (<expression> AS <type>)
```

The SQL `CAST` function converts a value from one type to another. If the type conversion fails, Data 360 SQL throws an error. In contrast, the `TRY_CAST` function returns NULL if the conversion fails.

The syntax `::` is equivalent to `CAST`.

## Casting to Array Types

You can create arrays by casting string literals or by using the [Array Constructor](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-func/array-constructor.md) syntax. See [Creating Arrays](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/array.md#creating-arrays) for the `::array(<type>)` literal syntax, `null` handling, and element quoting.

## Casting to JSON

You can parse a string into a [JSON](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/json.md) value by casting it to the `json` type. See [Parsing and Validation](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/datatype/json.md#parsing-and-validation) for how the cast validates the string and how `TRY_CAST` differs from `CAST`.

## Considerations

Data 360 Apps don't support the following conversions:

| Source Type  | Target Type                                                 |
| :----------- | :---------------------------------------------------------- |
| Any type     | Array types or `interval`                                   |
| Array types  | Any type                                                    |
| `numeric`    | `bool`, `float`, or `varchar`                               |
| `bool`       | `integer`                                                   |
| `integer`    | `smallint`                                                  |
| `bigint`     | `smallint` or `integer`                                     |
| `float`      | `smallint`, `integer`, `bigint`, `numeric`, or `bignumeric` |
| `bignumeric` | `float`                                                     |
| `time`       | `timestamp` or `timestamptz`                                |

## Examples

```sql
SELECT CAST('true' AS bool);
Result: t

SELECT CAST('tuu' AS bool);
Result: (error)

SELECT 'true'::bool;
Result: t

SELECT 'tuu'::bool;
Result: (error)

SELECT TRY_CAST('true' AS bool);
Result: t

SELECT TRY_CAST('tuu' AS bool);
Result: NULL
```
