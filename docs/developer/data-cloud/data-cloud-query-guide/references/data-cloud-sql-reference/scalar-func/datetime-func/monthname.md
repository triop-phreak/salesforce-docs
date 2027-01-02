---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f8b8cd0fe27ebb4cda4eccbc2356d7678f3f14a1816d879bfaf859f5e7c629
title: MONTHNAME
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/monthname.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/monthname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1006907c38713ad94dcf9f44f40092387f015e7f254fba7bc00d24cb2016fb5
products:
  - Data 360
---
# `MONTHNAME`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns a three-letter abbreviated month name for a date or timestamp value.

## Syntax

```sql
monthname(<date_value>)
```

## Arguments

### Required

- `<date_value>`: A `date`, `timestamp`, or `timestamptz` value.

## Returns

Returns three-letter abbreviated month-name text. NULL input returns NULL.

## Considerations

- Names use abbreviations such as `Jan`, `Feb`, and `Mar`.

## Examples

### Get month name from a date

Return the abbreviated month name for January 1, 2024.

```sql
SELECT monthname(DATE '2024-01-01') AS result;
```

Returns `Jan`.

## Related Documentation

- [DAYNAME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayname.md)
- [DAYOFWEEK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayofweek.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
