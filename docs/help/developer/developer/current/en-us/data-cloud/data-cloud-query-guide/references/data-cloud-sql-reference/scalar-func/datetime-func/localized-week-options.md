---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed3a5f4e2ff0d384d0d20bed021bfc81a82931281110227bd5ade10f9c79cda1
title: Localized Week Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/localized-week-options.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5977e04e8ffc3cbccf42702355fd9a2ef11afbd84ca9080d5465857b7b5b51ce
products:
  - Data 360
---

# Localized Week Options

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Localized week options define the start of a week and a year for the `localized_week` field in the [`EXTRACT` and `date_part`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md) and [`DATE_TRUNC`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md) functions.

## Options

- `first_day_of_localized_week => <value>`: The first day of the localized week. If `<value>` is `1`, every week and every year starts on a Monday. If `<value>` is `7`, the week and year start on a Sunday.

- `minimal_days_in_localized_first_week => <value>`: The minimum number of days that the localized first week of the year must contain to qualify as the first week of the year. The first week of a year starts on the first weekday defined by `first_day_of_localized_week`.

## Considerations

- **Data 360 Apps:** `EXTRACT` and `DATE_PART` support localized week extraction for `date` and `timestamptz` inputs, but not for `timestamp` inputs. `DATE_TRUNC` and `DATEDIFF` don't support the `'localized_week'` unit.

## Examples

These examples use this calendar:

| Monday     | Tuesday    | Wednesday  | Thursday   | Friday     | Saturday   | Sunday     |
| :--------- | :--------- | :--------- | :--------- | :--------- | :--------- | :--------- |
| 2024-12-30 | 2024-12-31 | 2025-01-01 | 2025-01-02 | 2025-01-03 | 2025-01-04 | 2025-01-05 |
| 2025-01-06 | 2025-01-07 | 2025-01-08 | 2025-01-09 | 2025-01-10 | 2025-01-11 | 2025-01-12 |
| ...        | ...        | ...        | ...        | ...        | ...        | ...        |
| 2025-12-29 | 2025-12-30 | 2025-12-31 | 2026-01-01 | 2026-01-02 | 2026-01-03 | 2026-01-04 |
| 2026-01-05 | 2026-01-06 | 2026-01-07 | 2026-01-08 | 2026-01-09 | 2026-01-10 | 2026-01-11 |

### Require at Least 1 Day in the First Week

```sql
SELECT EXTRACT(localized_week FROM timestamp '2026-01-04', first_day_of_localized_week => 1, minimal_days_in_localized_first_week => 1);
Result: 1
```

The first day of a week is set to Monday. The first week of 2026 starts on `2025-12-29` because it's the first Monday of the week that has at least 1 day in 2026.

### Require at Least 2 Days in the First Week

```sql
SELECT EXTRACT(localized_week FROM timestamp '2026-01-04', first_day_of_localized_week => 1, minimal_days_in_localized_first_week => 2);
Result: 53
```

The first day of a week is set to Monday. The first week of 2026 starts on `2026-01-05` because it's the first Monday of the week that has at least 2 days in 2026.

### Require at Least 3 Days in the First Week

```sql
SELECT EXTRACT(localized_week FROM timestamp '2026-01-04', first_day_of_localized_week => 1, minimal_days_in_localized_first_week => 3);
Result: 52
```

The first day of a week is set to Monday. The first week of 2026 starts on `2026-01-05` because it's the first Monday of the week that has at least 3 days in 2026.

## Related Documentation

- [EXTRACT and date_part](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [DATE_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md)
- [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
