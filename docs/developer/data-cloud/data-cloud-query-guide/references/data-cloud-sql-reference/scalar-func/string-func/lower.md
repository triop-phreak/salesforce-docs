---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c77dc77af78ea2f8b0334928c40142d22d2700c390a686ad156c42288f4e4ef7
title: LOWER
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/lower.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lower.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dde625b3f9ee76e26b102618966389985fc78a10d4c640017d12e812f270f6d7
products:
  - Data 360
---
# `LOWER`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Converts a string to lowercase.

## Syntax

```sql
lower(<string>)
```

## Arguments

### Required

- `<string>`: The string to convert.

## Returns

Returns a text value with all characters converted to lowercase.

## Considerations

- Non-alphabetic characters remain unchanged.

## Examples

### Convert to Lowercase

Transform an uppercase string.

```sql
SELECT lower('TOM') AS result;
```

Returns `'tom'`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
