---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62924a99da042f224992f4b6d922034be365a778bedd2ac517fb4217c2cf4a0
title: REGEXP_INSTR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-matching/regexp-instr.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-instr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0979eac4015b3d944e1ac494b61c504e8fdf92a77eb3ebc830ee57250c86f59
products:
  - Data 360
---
# `REGEXP_INSTR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the position of the first substring matching a regular expression pattern.

## Syntax

```sql
regexp_instr(<string>, <pattern>)
```

## Arguments

### Required

- `<string>`: The string to search within.
- `<pattern>`: The regular expression pattern to find.

## Returns

Returns an integer representing the one-based position of the match, or `0` if no match is found.

## Examples

### Find Pattern Position

Find the position of digits in a string.

```sql
SELECT regexp_instr('abc123def', '\d+') AS result;
```

Returns `4`, the position where digits begin.

### No Match

Returns `0` when pattern is not found.

```sql
SELECT regexp_instr('abcdef', '\d+') AS result;
```

Returns `0`.

### Find Word Position

Find the position of a word pattern.

```sql
SELECT regexp_instr('The quick brown fox', 'brown') AS result;
```

Returns `11`.

### Use in Filtering

Filter rows based on pattern position.

```sql
SELECT code FROM products
WHERE regexp_instr(code, '^[A-Z]{2}') = 1;
```

Returns products where code starts with two uppercase letters.

## Related Documentation

- [POSITION](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/position.md)
- [STRPOS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/strpos.md)
- [REGEXP_SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-substr.md)
- [Regular Expression Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string-matching.md#regular-expression-syntax)
