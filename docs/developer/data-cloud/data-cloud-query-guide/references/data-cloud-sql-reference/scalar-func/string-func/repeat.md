---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fe4f67d165799eb052e0516014fa26f9926668635a3bfe1b4012fc8c8cbd0d4
title: REPEAT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/repeat.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/repeat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7af8f01bd961519cfc371f5679e6a3fd606389f2e7964fd79da4a7de2de12def
products:
  - Data 360
---
# `REPEAT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Repeats a string a specified number of times.

## Syntax

```sql
repeat(<string>, <count>)
```

## Arguments

### Required

- `<string>`: The string to repeat.
- `<count>`: The number of times to repeat.

## Returns

Returns a text value that contains the repeated string.

## Considerations

- **Data 360 Apps:** `REPEAT` doesn't support a `bigint` repetition count.
- If count is 0 or negative, returns an empty string.
- Large counts may consume significant memory.

## Examples

### Repeat String

Repeat a string multiple times.

```sql
SELECT repeat('Hyper!', 2) AS result;
```

Returns `'Hyper!Hyper!'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
