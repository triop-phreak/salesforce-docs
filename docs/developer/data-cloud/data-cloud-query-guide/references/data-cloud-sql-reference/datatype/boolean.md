---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5700293fd07e9834fa0652f27c18194087d7de137bfc7b6606786bddad792788
title: Boolean Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/datatype/boolean.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/boolean.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b703ac02ef6c29cfaf8a21be1eadc5c99d652a51c21c827cb674be5d5a446401
products:
  - Data 360
---
# Boolean Type

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

The `boolean` type can have three states: true, false, and unknown. The SQL `NULL` value represents unknown. You can represent boolean constants in SQL queries with the SQL key words `TRUE`, `FALSE`, and `NULL`.

A [comparison](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/comparison-func/comparison-func.md) or a similar function call can result in a boolean value. You can also use [logical operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/logical.md) to combine boolean values.

To parse a `boolean` from a string, use one of these strings.

| True   | False   |
| :----- | :------ |
| `true` | `false` |
| `yes`  | `no`    |
| `on`   | `off`   |
| `1`    | `0`     |
| `t`    | `f`     |
| `y`    | `n`     |

Data 360 SQL ignores leading or trailing whitespace and isn’t case-sensitive. To use the string representations, provide the generic string-literal constant syntax. For example, 'yes'::boolean.

Data 360 SQL can’t automatically infer the type of `NULL` literals. To prevent errors, explicitly cast `NULL` to `boolean`. For example, `NULL::boolean`.

Converting a `boolean` to a string always emits either `true` or `false`, as shown in this example.

The table `test1` is defined as:
| a | b |
|-------|----------|
| true | sic est |
| false | non est |

Column `a` is a boolean value and column `b` is a text value.

```sql
SELECT * FROM test1;
```

Results:
| a | b |
|-------|----------|
| true | sic est |
| false | non est |

```sql
SELECT * FROM test1 WHERE a;

```

Results:
| a | b |
|------|---------|
| true | sic est |
