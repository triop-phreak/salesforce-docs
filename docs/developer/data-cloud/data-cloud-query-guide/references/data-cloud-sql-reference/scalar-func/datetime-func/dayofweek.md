---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455b0b4b40388c95cfa5880bae13c81e7872fa4ddc8e41a72620b77d5a7d4631
title: DAYOFWEEK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/dayofweek.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayofweek.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09297ed5a1cd9782ef0a2143a8300722720d05ee10a5c3b845f57d6824fdd445
products:
  - Data 360
---
# `DAYOFWEEK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns the day of the week as an integer.

## Syntax

```sql
dayofweek(<date_value>)
```

## Arguments

### Required

- `<date_value>`: A `date`, `timestamp`, or `timestamptz` value.

## Returns

Returns an integer from `0` (Sunday) through `6` (Saturday). NULL input returns NULL.

## Considerations

- Uses Snowflake numbering, not ISO numbering.

## Examples

### Get weekday number for Sunday

Return the weekday number for January 7, 2024, a Sunday.

```sql
SELECT dayofweek(DATE '2024-01-07') AS result;
```

Returns `0`.

### Get weekday number for Saturday

Return the weekday number for January 13, 2024, a Saturday.

```sql
SELECT dayofweek(DATE '2024-01-13') AS result;
```

Returns `6`.

## Related Documentation

- [DAYNAME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayname.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
