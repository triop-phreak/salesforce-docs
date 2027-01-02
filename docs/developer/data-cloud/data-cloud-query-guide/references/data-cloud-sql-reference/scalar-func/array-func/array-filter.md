---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96cd67de7ab18fd7936ac8cd0226ce06b20b3ac027fff034531db05bab452c62
title: ARRAY_FILTER
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/array-func/array-filter.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac257914accead01c2aa6182fb36950a110fd05168689bf0e17f4768b8c55bb2
products:
  - Data 360
---
# `ARRAY_FILTER`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Returns a new array containing only the elements for which the provided lambda expression returns true.

## Syntax

```sql
array_filter(<array>, <lambda>)
```

## Arguments

### Required

- `<array>`: The input array to filter.
- `<lambda>`: A lambda expression that takes one parameter and returns a boolean value. Elements for which the lambda returns true are included in the result.

## Returns

Returns an array containing only the elements where the lambda expression evaluated to true. Returns NULL if the input array is NULL. Returns an empty array if no elements match the condition.

## Considerations

- The lambda expression must return a boolean value. Non-boolean return types result in an error.
- The lambda can't reference columns or variables from the outer query scope.
- The order of elements in the result matches their order in the input array.

## Examples

### Filter Even Numbers

Keep only even numbers from an array.

```sql
SELECT array_filter(ARRAY[1, 2, 3, 4, 5, 6], lambda x: x % 2 = 0) AS evens;
```

Returns `[2, 4, 6]`.

### Filter with String Pattern Matching

Keep strings that don't contain uppercase letters.

```sql
SELECT array_filter(
  ARRAY['abc', 'very long string', 'UPPER case', 'lower case'],
  lambda x: NOT regexp_like(x, '[A-Z]')
) AS lowercase_only;
```

Returns `["abc", "very long string", "lower case"]`.

### Filter Multidimensional Arrays

Filter nested arrays based on their contents.

```sql
SELECT array_filter(
  ARRAY[ARRAY[1, 2, 3], ARRAY[4, 5, 6], ARRAY[2, 3, 4]],
  lambda x: array_contains(x, 3)
) AS contains_three;
```

Returns `[[1, 2, 3], [2, 3, 4]]`.

### Filter with Comparison

Keep elements greater than a threshold.

```sql
SELECT array_filter(ARRAY[10, 25, 5, 30, 15], lambda x: x > 20) AS large_values;
```

Returns `[25, 30]`.

### Combine with Other Array Functions

Chain ARRAY_FILTER with other array operations.

```sql
SELECT array_length(
  array_filter(ARRAY[1, 2, 3, 4, 5], lambda x: x > 2)
) AS count_above_two;
```

Returns `3`.

## Related Documentation

- [Lambda Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/lambda-expressions.md)
- [ARRAY_TRANSFORM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-transform.md)
- [ARRAY_CONTAINS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-contains.md)
- [Array Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/array.md)
