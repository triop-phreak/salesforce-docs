---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cd0d40b815614933ed535594a5241c74cb11e81342cf85459459d2282595dff
title: JUSTIFY_DAYS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/justify-days.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-days.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 741a53c498e2f4186c73ceb74a3579362d8b5f50af93f791ce9ef2d2f0363df4
products:
  - Data 360
---
# `JUSTIFY_DAYS`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Adjusts an interval so that 30-day time periods are represented as months.

## Syntax

```sql
justify_days(<interval>)
```

## Arguments

### Required

- `<interval>`: The interval to adjust.

## Returns

Returns an `interval` value.

## Examples

### Adjust an Interval

Represent 30-day periods within an interval as months.

```sql
SELECT justify_days(interval '35 days') AS result;
```

Returns `1 mon 5 days`.

## Related Documentation

- [JUSTIFY_HOURS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-hours.md)
- [JUSTIFY_INTERVAL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/justify-interval.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
