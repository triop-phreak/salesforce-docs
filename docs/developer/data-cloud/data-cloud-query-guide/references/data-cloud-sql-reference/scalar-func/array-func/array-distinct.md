---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 838379d42ae01de33342b7f59805e456cfe3ad6a95a9c7ca3be14b48f06f2eb1
title: ARRAY_DISTINCT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/array-func/array-distinct.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-distinct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cc1ae599998d194f189babfb45eeaaaec012724d09ad7f9cb4e046eb71ecdf5
products:
  - Data 360
---
# `ARRAY_DISTINCT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Returns an array with duplicate elements removed, preserving the first occurrence of each element.

## Syntax

```sql
array_distinct(<array>)
```

## Arguments

### Required

- `<array>`: The source array.

## Returns

Returns an array that contains only unique elements, with the first occurrence of each element preserved.

## Considerations

- Keeps only the first occurrence of each duplicate element.
- Preserves the relative order of elements.

## Examples

### Remove Duplicates

Get unique values from an array with duplicates.

```sql
SELECT array_distinct(array[1, 2, 1, 3]) AS result;
```

Returns `array[1, 2, 3]`, removing the duplicate 1 and keeping the first occurrence.

## Related Documentation

- [Array Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/array.md)
