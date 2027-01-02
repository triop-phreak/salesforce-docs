---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa51eb255b68b2f8ed6eb10a30157866889dcade7d4d15ae64bf5028c711f16d
title: ENCODE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/encode.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/encode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65d054bed1091b6384524e68fd832971054d8fd5b3bd9579b4f47db0cdbde96f
products:
  - Data 360
---
# `ENCODE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Encodes binary data into a textual representation.

## Syntax

```sql
encode(<data>, <format>)
```

## Arguments

### Required

- `<data>`: The binary data to encode.
- `<format>`: The format to use when encoding the string (`base64`, `hex`, or `escape`).

## Returns

Returns a text value that contains the encoded representation.

## Considerations

- The `escape` format converts zero bytes and high-bit-set bytes to octal sequences.

## Examples

### Encode to Base64

Encode binary data to base64.

```sql
SELECT encode('123\000\001', 'base64') AS result;
```

Returns `'MTIzXDAwMFwwMDE='`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
