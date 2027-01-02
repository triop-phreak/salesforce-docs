---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 168eb5bf19cb04461c8114474349af0d96a0ac8b8977942c7442c28cd3ac8e50
title: LENGTH
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/length.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/length.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee5cd31a1c3ae380db65a864064aebfa0f6f7ef86ce12a9c49e5ba5a296a3e6e
products:
  - Data 360
---
# `LENGTH`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the number of characters in a string.

## Syntax

```sql
length(<string>)
```

## Arguments

### Required

- `<string>`: The string to measure.

## Returns

Returns an integer that represents the number of characters.

## Considerations

- Equivalent to `char_length` and `character_length`.
- Counts characters, not bytes.

## Examples

### Get String Length

Count characters in a string.

```sql
SELECT length('jose') AS result;
```

Returns `4`.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
