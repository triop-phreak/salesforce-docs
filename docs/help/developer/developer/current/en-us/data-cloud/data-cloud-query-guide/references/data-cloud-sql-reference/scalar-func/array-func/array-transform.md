---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f18c36a90f57ff093dd49e6a990163adbe4307d4127a2d25c8428452845baee8
title: ARRAY_TRANSFORM
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/array-func/array-transform.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-transform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef0758569d40d079f92d0e3e5374213c6232ed4d7b7b17312d2210e166a181df
products:
  - Data 360
---
# `ARRAY_TRANSFORM`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Applies a lambda expression to each element (or corresponding elements from multiple arrays) and returns a new array with the transformed values.

## Syntax

```sql
array_transform(<array1>[, <array2>, ...], <lambda>)
```

## Arguments

### Required

- `<array1>`: The first input array.
- `<lambda>`: A lambda expression that defines the transformation. The number of parameters in the lambda must match the number of input arrays.

### Optional

- `<array2>, ...`: Additional input arrays. When multiple arrays are provided, the lambda receives corresponding elements from each array. All arrays must have the same length.

## Returns

Returns an array with the same length as the input arrays, where each element is the result of applying the lambda expression to the corresponding input element(s). Returns NULL if any input array is NULL.

## Considerations

- All input arrays must have the same length. Mismatched lengths result in an error.
- NULL elements in the input arrays propagate through the lambda. If any input element is NULL, the corresponding output element is typically NULL (depending on the lambda expression).
- The lambda's return type determines the output array's element type. If the lambda returns only NULL, you must explicitly cast it to a specific type.
- Empty arrays return an empty array.

## Examples

### Transform a Single Array

Double each element in an array.

```sql
SELECT array_transform(ARRAY[1, 2, 3], lambda x: x * 2) AS doubled;
```

Returns `[2, 4, 6]`.

### Combine Two Arrays

Add corresponding elements from two arrays.

```sql
SELECT array_transform(ARRAY[1, 2, 3], ARRAY[10, 20, 30], lambda x, y: x + y) AS sums;
```

Returns `[11, 22, 33]`.

### String Concatenation

Concatenate corresponding strings from two arrays.

```sql
SELECT array_transform(
  ARRAY['hello', 'good'],
  ARRAY[' world', ' bye'],
  lambda x, y: x || y
) AS greetings;
```

Returns `["hello world", "good bye"]`.

### Conditional Transformation

Use CASE to apply conditional logic.

```sql
SELECT array_transform(
  ARRAY[1, 5, 3],
  ARRAY[4, 2, 6],
  lambda x, y: CASE WHEN x > y THEN x ELSE y END
) AS maximums;
```

Returns `[4, 5, 6]`.

### Comparison Operations

Compare corresponding elements and return boolean results.

```sql
SELECT array_transform(ARRAY[1, 5, 3], ARRAY[4, 2, 6], lambda x, y: x > y) AS comparisons;
```

Returns `[false, true, false]`.

### Three or More Arrays

Combine elements from three arrays.

```sql
SELECT array_transform(
  ARRAY[1, 2],
  ARRAY[3, 4],
  ARRAY[5, 6],
  lambda x, y, z: x + y + z
) AS totals;
```

Returns `[9, 12]`.

### NULL Handling

NULL elements propagate through the transformation.

```sql
SELECT array_transform(ARRAY[1, NULL, 3], ARRAY[4, 5, 6], lambda x, y: x + y) AS result;
```

Returns `[5, NULL, 9]`.

### Nested Array Transform

Use nested calls to chain transformations.

```sql
SELECT array_transform(
  array_transform(ARRAY[1, 2], ARRAY[3, 4], lambda x, y: x + y),
  ARRAY[10, 20],
  lambda x, y: x * y
) AS result;
```

Returns `[40, 120]`.

## Related Documentation

- [Lambda Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/lambda-expressions.md)
- [ARRAY_FILTER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-filter.md)
- [Array Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/array.md)
