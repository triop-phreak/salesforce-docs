---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b83720b751fb370cc4b59cd17b557af90d1b982d5a87a75fc2b7ff0a87c317
title: TO_HEX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/to-hex.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-hex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9cba7c4f81a6f8f0410887097cd06668a81eac15278ededa11fb417d14c608c
products:
  - Data 360
---
# `TO_HEX`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Converts data to its equivalent hexadecimal representation.

## Syntax

```sql
to_hex(<data>)
```

## Arguments

### Required

- `<data>`: The data to encode (int, bigint, or bytea).

## Returns

Returns a text value containing the hexadecimal representation of the data.

## Considerations

- **Data 360 Apps:** `TO_HEX` supports `bytea` arguments. Integer arguments aren't supported.
- Output is lowercase hexadecimal without a '0x' prefix.

## Examples

### Convert to Hex

Encode an integer to hexadecimal.

```sql
SELECT to_hex(2147483647) AS result;
```

Returns `'7fffffff'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
