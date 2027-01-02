---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b49d6648d29e2366d4a72bf981404d8e7bba2be6a73c5c4d2d253e9b7cdfe10
title: ARRAY_LENGTH
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/array-func/array-length.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-length.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb81740837fabc1f65ceea96b6a4b37f1e7d998af9002a82d0c333cbedc297f2
products:
  - Data 360
---
# `ARRAY_LENGTH`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the total number of elements in an array.

## Syntax

```sql
array_length(<array>)
```

## Arguments

### Required

- `<array>`: The array to measure.

## Returns

Returns an integer that represents the total number of elements in the array.

## Considerations

- Returns the count of all elements including NULL and duplicate values.
- For an empty array, returns 0.

## Examples

### Count Array Elements

Determine the number of elements in an array.

```sql
SELECT array_length(array[1, 2, 3]) AS element_count;
```

Returns `3`, counting all elements in the array.

## Related Documentation

- [Array Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/array.md)
