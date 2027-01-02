---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a35a698a6a44527d19c377d79801815b1afb49e4b6158c1d5bf1a6c00b1bb2
title: LEFT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/left.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/left.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52bf52d14fb1660351ee3e5e22d5621eb63986f1cd9e7ba55f72a8b0be263b3b
products:
  - Data 360
---
# `LEFT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns the first _n_ characters from a string.

## Syntax

```sql
left(<string>, <n>)
```

## Arguments

### Required

- `<string>`: The source string.
- `<n>`: The number of characters to return. When negative, returns all but the last |_n_| characters.

## Returns

Returns a text value that contains the leftmost characters.

## Considerations

- **Data 360 Apps:** `LEFT` doesn't support a `bigint` length argument.
- When _n_ is negative, returns all but the last |_n_| characters.
- If _n_ exceeds string length, returns the entire string.

## Examples

### Get First Characters

Extract the first two characters.

```sql
SELECT left('abcde', 2) AS result;
```

Returns `'ab'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
