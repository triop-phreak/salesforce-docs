---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f70cc016acd28eea5c64afc6a1663196d67dc263336344c398dc14f6533dbcd0
title: SUBSTRING
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/substring.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/substring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e57bc1c29d0e5fd7e9080af096e4969de5779fbf2677106cb84cc5de662de9b
products:
  - Data 360
---
# `SUBSTRING`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Extracts a substring from a string starting at a specified position.

## Syntax

```sql
substring(<string> from <start> for <count>)
```

## Arguments

### Required

- `<string>`: The source string.
- `<start>`: The starting position (1-based).
- `<count>`: The number of characters to extract.

## Returns

Returns a text value containing the extracted substring.

## Considerations

- **Data 360 Apps:** `SUBSTRING` doesn't support `bigint` starting-position or character-count arguments.
- Position indexing is 1-based.
- If `<start>` plus `<count>` exceeds the string length, the function returns characters to the end of string.
- Same as `substr(string from start for count)`.

## Examples

### Extract Substring

Extract characters from a string.

```sql
SELECT substring('Thomas' from 2 for 3) AS result;
```

Returns `'hom'`, extracting 3 characters starting at position 2.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
