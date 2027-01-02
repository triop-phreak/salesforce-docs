---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 256cf358782984a80da4b215df6ed404e38eb560b9087b5806fe2803487a99f3
title: REPLACE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/replace.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/replace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81d63029654d98cee3181c15d7427fa548a00cbe69ae1870136f63af77011ce5
products:
  - Data 360
---
# `REPLACE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Replaces all occurrences of a substring with another substring.

## Syntax

```sql
replace(<string>, <from>, <to>)
```

## Arguments

### Required

- `<string>`: The source string.
- `<from>`: The substring to find.
- `<to>`: The replacement substring.

## Returns

Returns a text value with all occurrences replaced.

## Considerations

- Replaces _all_ occurrences, not just the first.
- Replacement is case-sensitive.

## Examples

### Replace Substring

Replace all occurrences of a substring.

```sql
SELECT replace('abcdefabcdef', 'cd', 'XX') AS result;
```

Returns `'abXXefabXXef'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
