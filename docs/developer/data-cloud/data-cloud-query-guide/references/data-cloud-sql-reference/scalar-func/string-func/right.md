---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75bb9342c00d3d47558267e2a07a5c90fc8014177008cbbcf3b0ee202bf7a9ed
title: RIGHT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/right.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/right.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cfbd7a4892337257d1869a1fd80f42f04b89208eef34bd119ec6d3591515de4
products:
  - Data 360
---
# `RIGHT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns the last _n_ characters from a string.

## Syntax

```sql
right(<string>, <n>)
```

## Arguments

### Required

- `<string>`: The source string.
- `<n>`: The number of characters to return. When negative, returns all but the first |_n_| characters.

## Returns

Returns a text value that contains the rightmost characters.

## Considerations

- **Data 360 Apps:** `RIGHT` doesn't support a `bigint` length argument.
- If <n> exceeds the length of the string, returns the entire string.

## Examples

### Get Last Characters

Extract the last two characters.

```sql
SELECT right('abcde', 2) AS result;
```

Returns `'de'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
