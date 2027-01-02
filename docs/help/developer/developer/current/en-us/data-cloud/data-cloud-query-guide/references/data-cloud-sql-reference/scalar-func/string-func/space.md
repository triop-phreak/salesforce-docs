---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9374ba229babfc086efff2ae950eb90ba8da581bb42f60afd5263d3aa653546
title: SPACE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/space.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/space.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 240211fa56cc5ac69412b7d18ac3a574af05d52df00d135d0acd31b6b1b284cd
products:
  - Data 360
---
# `SPACE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns a string of whitespace characters of the specified length.

## Syntax

```sql
space(<length>)
```

## Arguments

### Required

- `<length>`: The number of space characters to generate.

## Returns

Returns a text value that contains the specified number of spaces.

## Considerations

- If length is `0` or negative, the function returns an empty string.

## Examples

### Generate Spaces

Create a string of five spaces.

```sql
SELECT space(5) AS result;
```

Returns a string containing 5 space characters.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
