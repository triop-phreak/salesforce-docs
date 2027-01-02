---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38915b552f36b821576239f68614d67a9a357427b53cf47ec200ca29b327bc9f
title: BIT_LENGTH
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/bit-length.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bit-length.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71e1a98b302fc5334fcea286b134f3926e7b3ed8237e96ecf337b323f3d72e05
products:
  - Data 360
---
# `BIT_LENGTH`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the number of bits in a string.

## Syntax

```sql
bit_length(<string>)
```

## Arguments

### Required

- `<string>`: The string to measure.

## Returns

Returns an integer representing the number of bits in the string.

## Considerations

- For UTF-8 strings, multi-byte characters contribute more bits proportionally.
- Each byte equals 8 bits.

## Examples

### Calculate Bit Length

Get the bit length of a string.

```sql
SELECT bit_length('jose') AS result;
```

Returns `32` (4 characters × 8 bits per byte).

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
