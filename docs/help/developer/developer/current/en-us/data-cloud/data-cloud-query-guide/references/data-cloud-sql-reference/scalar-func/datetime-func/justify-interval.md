---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ee3f27215d9fa086df41a4c2cb5796473518051827b26a62a17c62fdc8aa68
title: JUSTIFY_INTERVAL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/justify-interval.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-interval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00fca3f380d7d2a7cc26b199f012c0a476c3cb56d0576c4389c8d8cfbddc5bcb
products:
  - Data 360
---
# `JUSTIFY_INTERVAL`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Adjusts an interval using `justify_days` and `justify_hours` with additional sign adjustments.

## Syntax

```sql
justify_interval(<interval>)
```

## Arguments

### Required

- `<interval>`: The interval to adjust.

## Returns

Returns an `interval` value.

## Examples

### Adjust an Interval

Apply `justify_days` and `justify_hours` adjustments, along with sign adjustments, to an interval.

```sql
SELECT justify_interval(interval '1 mon -1 hour') AS result;
```

Returns `29 days 23:00:00`.

## Related Documentation

- [JUSTIFY_DAYS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-days.md)
- [JUSTIFY_HOURS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-hours.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
