---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04387c1ccc42e74a6997871ea1c0917747060516790c2746eb7659ce758e8318
title: REVERSE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/reverse.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/reverse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 658b306d434b162bc9f035ddecf7994a97319dc4ca0c72e23ab99cbcad5c4ee2
products:
  - Data 360
---
# `REVERSE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns a string with characters in reverse order.

## Syntax

```sql
reverse(<string>)
```

## Arguments

### Required

- `<string>`: The string to reverse.

## Returns

Returns a text value with characters in reverse order.

## Considerations

- For multi-byte UTF-8 characters, individual characters are preserved and reversed.

## Examples

### Reverse String

Reverse the characters in a string.

```sql
SELECT reverse('abcde') AS result;
```

Returns `'edcba'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
