---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c035a720295560ef4071b399726bbfc5ec454f472604f7d428920f9bed88ed03
title: ARRAY_REMOVE_AT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/array-func/array-remove-at.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-remove-at.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1486a3fcb5190c8926da55a070bd826be56f1f12ed74b76e4e58c463299de49
products:
  - Data 360
---
# `ARRAY_REMOVE_AT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Returns an array with the element at a specified position removed.

## Syntax

```sql
array_remove_at(<array>, <position>)
```

## Arguments

### Required

- `<array>`: The source array.
- `<position>`: The 1-based index of the element to remove.

## Returns

Returns an array with the element at the specified position removed.

## Considerations

- Validate positions before use to avoid unexpected behavior with out-of-bounds values. If you provide a position out-of-bounds no array elements are removed.

## Examples

### Remove at Position

Remove the element at index 2.

```sql
SELECT array_remove_at(array[1, 3, 5, 3], 2) AS result;
```

Returns `array[1, 5, 3]`, removing the element at position 2.

## Related Documentation

- [Array Data Type](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/array.md)
