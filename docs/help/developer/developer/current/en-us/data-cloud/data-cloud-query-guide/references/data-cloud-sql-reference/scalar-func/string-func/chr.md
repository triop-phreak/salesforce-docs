---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d4da431c6ff5ed261ce42d9ea03a1d7d48ae9b461dde10be42656c2fdd8de2
title: CHR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/chr.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/chr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c32d9d2d2ccd51502fc4fa6b55768e78c1f9600084d510f594d555f518715b66
products:
  - Data 360
---
# `CHR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Returns the character corresponding to a given numeric code.

## Syntax

```sql
chr(<code>)
```

## Arguments

### Required

- `<code>`: The ASCII code or Unicode code point.

## Returns

Returns a single character corresponding to the given code.

## Considerations

- For UTF-8, the function treats the argument as a Unicode code point.
- The NULL (0) character isn’t allowed because text data types can’t store NULL bytes.

## Examples

### Convert Code to Character

Get the character for an ASCII code.

```sql
SELECT chr(65) AS result;
```

Returns `'A'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
