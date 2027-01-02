---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cb93774c1fd62f97ff4e889e7a98527344d5230312fd9c63e118fca31d14ae7
title: DATEDIFF
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/datediff.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datediff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 232c821260ef2565d2a1f240adbc0e78ad08b6f310debdb169acf3cf1beb99a8
products:
  - Data 360
---
# `DATEDIFF`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Calculates the difference between two timestamps in the specified unit.

## Syntax

```sql
datediff(<field> text, <start> timestamp, <end> timestamp)
```

## Arguments

### Required

- `<field>`: The unit of time to measure the difference in, such as `day`, `month`, or `year`.
- `<start>`: The starting timestamp.
- `<end>`: The ending timestamp.

## Returns

Returns the difference as an `integer`.

## Considerations

- **Data 360 Apps:** `DATEDIFF` doesn't support the `'dow'`, `'doy'`, or `'localized_week'` units.
- **Data 360 Apps:** Fiscal date units (`fiscal_week`, `fiscal_month`, `fiscal_quarter`, and `fiscal_year`) aren't supported.
- `DATEDIFF` also supports fiscal date units, such as `fiscal_week`, `fiscal_month`, `fiscal_quarter`, and `fiscal_year`, along with fiscal calendar options. See [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md).

## Examples

### Calculate a Date Difference

Measure the number of days between two dates.

```sql
SELECT datediff('day', timestamp '2001-02-03', timestamp '2001-02-13') AS result;
```

Returns `10`.

## Related Documentation

- [DATE_ADD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-add.md)
- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
