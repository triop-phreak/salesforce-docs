---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b992892272754f9c153b61750b79965c0eaa04acde6ce051b41686d4ed391b5
title: STARTS_WITH
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/starts-with.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/starts-with.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: effa09ea4b39b3a420f93388f5442c4ff6cbdc1cc67c21d61cb9057a8e351a77
products:
  - Data 360
---
# `STARTS_WITH`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns `true` if a string starts with a specified prefix.

## Syntax

```sql
starts_with(<string>, <prefix>)
```

## Arguments

### Required

- `<string>`: The string to check.
- `<prefix>`: The prefix to look for.

## Returns

Returns a boolean value that indicates whether the string starts with the prefix.

## Considerations

- Comparison is case-sensitive.
- An empty prefix returns true for any string.

## Examples

### Check Prefix

Check whether a string starts with a prefix.

```sql
SELECT starts_with('alphabet', 'alph') AS result;
```

Returns `true`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
