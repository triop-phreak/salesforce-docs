---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 738195662e72e105fcb60856fa805b79238eb25105e52ed71c7b62e111aebd77
title: DATE_TRUNC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/date-trunc.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e193c222b277a334456cb3eb5503566bbf09db6e53947aa8659659003c13ad0c
products:
  - Data 360
---
# `DATE_TRUNC`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Truncates a timestamp, timestamptz, or interval to a specified precision, such as hour, day, or month.

## Syntax

```sql
DATE_TRUNC(
  <field>,
  <source>
    [, <time_zone>]
    [, <fiscal_option> [, ...] ]
    [, first_day_of_localized_week => <value> ]
)
```

## Arguments

### Required

- `<field>`: The precision to truncate to. Sets all lower-order fields to zero, or to one for day and month.

  Valid values: `microseconds`, `milliseconds`, `second`, `minute`, `hour`, `day`, `week`, `localized_week`, `fiscal_week`, `month`, `fiscal_month`, `quarter`, `fiscal_quarter`, `year`, `fiscal_year`, `decade`, `century`, and `millennium`.

- `<source>`: The value to truncate.

  Valid values: `timestamp`, `timestamptz`, or `interval`. `DATE_TRUNC` casts values of type `date` and `time` to `timestamp` or `interval`, respectively.

### Optional

- `<time_zone>`: The time zone to truncate with respect to. Applies only to `timestamptz` input. By default, `DATE_TRUNC` uses the current time zone.
- `<fiscal_option>`: A fiscal calendar option that defines the start date of the fiscal calendar. `<source>` must be of type `date`, `timestamp`, or `timestamptz`, and `<field>` must be `fiscal_week`, `fiscal_month`, `fiscal_quarter`, or `fiscal_year`. See [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md).
- `first_day_of_localized_week => <value>`: A localized week option that defines the start of a week. `<source>` must be of type `date`, `timestamp`, or `timestamptz`, and `<field>` must be `localized_week`. See [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md).

## Returns

Returns a `timestamp`, `timestamptz`, or `interval` value that matches the type of the source.

## Considerations

- **Data 360 Apps:** `DATE_TRUNC` doesn't support the `'localized_week'` unit or `interval` arguments.
- **Data 360 Apps:** Fiscal date units (`fiscal_week`, `fiscal_month`, `fiscal_quarter`, and `fiscal_year`) aren't supported.
- `<source>` can't be of type `interval` when `<field>` is `week`, because a month can contain a fractional number of weeks.
- You can't provide a time zone with `timestamp` or `interval` input.
- With `timestamptz` input, `DATE_TRUNC` truncates with respect to a time zone. For example, truncating to `day` produces the value that is midnight in that zone.

## Examples

These examples assume the local time zone is `America/New_York`.

### Truncate to an Hour

```sql
SELECT DATE_TRUNC('hour', TIMESTAMP '2001-02-16 20:38:40');
```

Returns `2001-02-16 20:00:00`.

### Truncate to a Year

```sql
SELECT DATE_TRUNC('year', TIMESTAMP '2001-02-16 20:38:40');
```

Returns `2001-01-01 00:00:00`.

### Truncate an Interval

```sql
SELECT DATE_TRUNC('hour', INTERVAL '3 days 02:47:33');
```

Returns `3 days 02:00:00`.

### Truncate with Respect to a Time Zone

```sql
SELECT DATE_TRUNC('day', timestamptz '2001-02-16 20:38:40+00');
```

Returns `2001-02-16 00:00:00-05`.

### Truncate to a Fiscal Year

```sql
SELECT DATE_TRUNC('fiscal_year', TIMESTAMP '2001-02-16 20:38:40', fiscal_year_start_month => 2);
```

Returns `2001-02-01 00:00:00`.

## Related Documentation

- [EXTRACT and date_part](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md)
- [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
