---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 876175e6e87a9d9d74597933f224d43bc80e0a10a36b2b546eb55648c96ea159
title: DATE_ADD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/date-add.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-add.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa2d7fc3105eeb6397637b92805f880e34713f7a1c2995d0072c7a32c47c6745
products:
  - Data 360
---
# `DATE_ADD`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Adds a multiple of the specified date unit to a date or timestamp.

## Syntax

```sql
date_add(<field> text, <value> int, <timestamp> timestamp)
```

## Arguments

### Required

- `<field>`: The unit of time to add, such as `day`, `month`, or `year`.
- `<value>`: The integer multiple of the unit to add.
- `<timestamp>`: The source date or timestamp.

## Returns

Returns the result as a `timestamp`.

## Examples

### Add Time to a Timestamp

Add two years to a timestamp.

```sql
SELECT date_add('year', 2, timestamp '2021-02-16 11:01:02') AS result;
```

Returns `2023-02-16 11:01:02`.

## Related Documentation

- [DATEDIFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datediff.md)
- [DATE_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
