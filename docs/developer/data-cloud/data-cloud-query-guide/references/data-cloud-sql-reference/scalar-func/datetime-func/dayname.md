---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2def95c6c5845aa3318eb076194d2f6bd96b892dad25ca2f2afba09a41036151
title: DAYNAME
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/dayname.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a42c734aa5bf923a31ff9d608ffef2501441c282d844d55f93544e8147a671c
products:
  - Data 360
---
# `DAYNAME`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns a three-letter abbreviated day name for a date or timestamp value.

## Syntax

```sql
dayname(<date_value>)
```

## Arguments

### Required

- `<date_value>`: A `date`, `timestamp`, or `timestamptz` value.

## Returns

Returns three-letter abbreviated day-name text. NULL input returns NULL.

## Considerations

- Names use abbreviations such as `Mon`, `Tue`, and `Wed`.

## Examples

### Get day name from a date

Return the abbreviated day name for January 1, 2024.

```sql
SELECT dayname(DATE '2024-01-01') AS result;
```

Returns `Mon`.

## Related Documentation

- [DAYOFWEEK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dayofweek.md)
- [MONTHNAME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/monthname.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
