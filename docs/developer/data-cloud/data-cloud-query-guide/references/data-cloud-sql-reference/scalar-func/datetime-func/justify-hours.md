---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3d37e2a4b0e4e3a61872c0edc608021ef0c1852a5c6c939155323d30467ec51
title: JUSTIFY_HOURS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/justify-hours.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-hours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dc9d872ce461eb0e23199c1524a4ff37addc3affbfb74b1d9a42cac7cd6461a
products:
  - Data 360
---
# `JUSTIFY_HOURS`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Adjusts an interval so that 24-hour time periods are represented as days.

## Syntax

```sql
justify_hours(<interval>)
```

## Arguments

### Required

- `<interval>`: The interval to adjust.

## Returns

Returns an `interval` value.

## Examples

### Adjust an Interval

Represent 24-hour periods within an interval as days.

```sql
SELECT justify_hours(interval '27 hours') AS result;
```

Returns `1 day 03:00:00`.

## Related Documentation

- [JUSTIFY_DAYS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-days.md)
- [JUSTIFY_INTERVAL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-interval.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
