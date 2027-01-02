---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 528eecc9f285578e54eeff79683f45ac2fc01352f671b9de3188ef410679585f
title: POSITION
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-func/position.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/position.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1043dc99c2764d120b25325851f753d314088b84e792bd072eb9bb05f3fff748
products:
  - Data 360
---
# `POSITION`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns the location of a substring within a string.

## Syntax

```sql
position(<substring> in <string> [, start => s] [, occurrence => n])
```

## Arguments

### Required

- `<substring>`: The substring to search for.
- `<string>`: The string to search within.

### Optional

- `start`: The position to start searching from.
- `occurrence`: Which occurrence to find (nth occurrence).

## Returns

Returns an integer that represents the 1-based position of the substring, or `0` if not found.

## Considerations

- **Data 360 Apps:** `POSITION` doesn't support the optional occurrence argument.

## Examples

### Find Substring Position

Locate a substring within a string.

```sql
SELECT position('om' in 'Thomas') AS result;
```

Returns `3`, indicating 'om' starts at position 3.

### Find Substring Starting From Position

Locate the second occurrence of a substring within a string starting from position 16.

```sql
SELECT position('sea' in 'Sally sells sea shells by the sea shore, how many sea shells did she sell?')
```

Returns `51`, indicating that the second 'sea' after position 16 starts at position 51.

## Related Documentation

- [String Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/string.md)
