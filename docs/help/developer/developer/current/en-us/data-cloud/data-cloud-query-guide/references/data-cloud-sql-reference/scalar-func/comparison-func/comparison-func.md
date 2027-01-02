---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84c96f31e6b8260e95153d6bc8a44a0010f3c1f51fbfb9ec96e3d9eee5b8dbad
title: Comparison Operators and Predicates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/comparison-func.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96b6390c0f06de275ca0425339beb1763396541d83635e20e65e141341f316c6
products:
  - Data 360
---
# Comparison Operators and Predicates

Comparison operators and predicates compare values and return a boolean result. Use them to:

- **Compare two values** with the standard relational operators.
- **Test ranges** with `BETWEEN`.
- **Handle `NULL` and boolean states** with `NULL`-aware and truth-value predicates.
- **Compare against a set of values** with `IN`, `ANY`/`SOME`, and `ALL`.

## Considerations

- Ordinary comparison operators yield `NULL` (signifying "unknown") if either input is `NULL`. To compare `NULL` as an ordinary value, use the `IS [NOT] DISTINCT FROM` predicates.
- `IN`/`NOT IN` and the array quantifiers compare a value against multiple values without a subquery. For the subquery forms of these constructs, see [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/subquery-comparison.md).

## Operators

Compare two values:

- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-operators.md) — Compare two values with `<`, `>`, `=`, and related operators.

## Range and Null Tests

Test ranges, `NULL` values, and boolean truth values:

- [BETWEEN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/between.md) — Test whether a value falls within an inclusive range.
- [Null and Boolean Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/null-bool-predicates.md) — Test for `NULL` values and boolean truth values, including `NULL`-safe comparisons.

## Set Membership and Quantifiers

Compare a value against a set of values:

- [ANY, SOME, and ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some-all-array.md) — Compare a value against each element of an array.
- [IN and NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/in.md) — Compare a value against a list of values.

## Related Documentation

- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/subquery-comparison.md)
- [Scalar Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-functions.md)
