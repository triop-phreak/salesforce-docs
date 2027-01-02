---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c8a57aeb2a3d8ca30f8e174451243e2e78bb87144aaac6c5fac8ffd8ce43616
title: ANY, SOME, and ALL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/any-some-all-array.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some-all-array.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a0db0f3c9900ddbd88667bee60c6b00238d7c1cb9f80eb5e260e47189f209b
products:
  - Data 360
---

# `ANY`, `SOME`, and `ALL`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Applies a comparison operator between an expression and each element of an array. Returns a boolean result. `SOME` is a synonym for `ANY`.

## Syntax

```sql
<expression> <operator> ANY ( <array> )
<expression> <operator> SOME ( <array> )
<expression> <operator> ALL ( <array> )
```

## Arguments

### Required

- `<expression>`: The left-hand value to compare against each array element.
- `<operator>`: A comparison operator that returns a boolean result.
- `<array>`: An array value, such as an array constructor (`ARRAY[1, 2, 3]`) or a cast array literal (`'[1, 2, 3]'::int[]`).

## Returns

`ANY` (or its synonym `SOME`) returns `true` if the comparison holds for any element, and `false` if no element matches, including when the array is empty.

`ALL` returns `true` if the comparison holds for every element, including when the array is empty.

Returns `NULL` if no comparison succeeds and at least one element yields `NULL`.

## Considerations

- These operators are the non-subquery counterparts of the subquery forms [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/any-some.md) and [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/all.md).

## Examples

### Match Any Element

```sql
SELECT 1 = ANY (ARRAY[1, 2, 3]) AS result;
```

Returns `true`.

### Match Every Element

```sql
SELECT 1 = ALL (ARRAY[1, 2, 3]) AS result;
```

Returns `false` because not every element equals `1`.

### Empty Array

```sql
SELECT 4 = ANY (ARRAY[]::int[]) AS any_result,
       4 = ALL (ARRAY[]::int[]) AS all_result;
```

Returns `false` for `any_result` and `true` for `all_result` because an empty array has no element to contradict `ALL`.

## Related Documentation

- [IN and NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/in.md)
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/subquery-comparison.md)
- [Comparison Operators and Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.md)
