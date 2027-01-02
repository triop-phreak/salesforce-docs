---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34e7c88d232d4234ba09c9ab502d304d0dd248e16ba2ae450e5bbb0cec48f899
title: EXTRACT and DATE_PART
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/extract.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef27d82e9fd44817ed3b7f78ac3c400f9779053cf19562f81a06e3b53ab5ad22
products:
  - Data 360
---

# `EXTRACT` and `DATE_PART`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Retrieves a subfield, such as the year or hour, from a date, time, timestamp, or interval value. `EXTRACT` and `date_part` are equivalent. Use `EXTRACT` for computational processing. To display date or time values as formatted text, see [Formatting Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/formatting-func.md).

## Syntax

```sql
EXTRACT(
    <field>
    FROM
        <source>
        [ , <fiscal_option>, ...]
        [ , <localized_week_option>, ...]
)
```

```sql
DATE_PART(<field>, <source>)
```

## Arguments

### Required

- `<field>`: An identifier or string that selects the field to extract from the source value. `EXTRACT` and `date_part` support the same field options. For valid options, see [Fields](#fields).
- `<source>`: The value to extract the field from. Must be an expression of type `date`, `timestamp`, `timestamptz`, `time`, or `interval`. These functions cast values of type `date` to `timestamp`.

### Optional

- `<fiscal_option>`: A fiscal calendar option that defines the start date of the fiscal calendar. `<source>` must be of type `date`, `timestamp`, or `timestamptz`, and `<field>` must be `fiscal_week`, `fiscal_month`, `fiscal_quarter`, or `fiscal_year`. See [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md).
- `<localized_week_option>`: A localized week option that defines the start of a week and a year. `<source>` must be of type `date`, `timestamp`, or `timestamptz`, and `<field>` must be `localized_week`. See [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md).

## Returns

The result type of `EXTRACT` depends on the field:

- `numeric(8,6)` for the field `second`
- `numeric(18,6)` for the field `epoch`
- `integer` for any other field

The result type of `date_part` is always `double precision`, independent of the selected field.

## Considerations

- **Data 360 Apps:** `EXTRACT` and `DATE_PART` don't support the `timezone`, `timezone_hour`, `timezone_minute`, `fiscal_month`, `fiscal_quarter`, `fiscal_week`, or `fiscal_year` fields. `DATE_PART` also doesn't support the `'ago'`, `'julian'`, `'timezonehour'`, or `'timezoneminute'` field values.
- **Data 360 Apps:** Extracting `localized_week` is supported for `date` and `timestamptz` inputs, but not for `timestamp` inputs.

## Fields

- `century`

  - : The century. The first century starts at 0001-01-01 00:00:00 AD. There's no century number 0.

    ```sql
    SELECT EXTRACT(CENTURY FROM TIMESTAMP '2000-12-16 12:21:13');
    Result: 20

    SELECT EXTRACT(CENTURY FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 21
    ```

- `day`

  - : For `timestamp` values, the day of the month (1–31). For `interval` values, the number of days.

    ```sql
    SELECT EXTRACT(DAY FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 16

    SELECT date_part('day', INTERVAL '40 days 1 minute');
    Result: 40
    ```

- `decade`

  - : The year field divided by 10.

    ```sql
    SELECT EXTRACT(DECADE FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 200
    ```

- `dow`

  - : The day of the week as Sunday (`0`) to Saturday (`6`).

    ```sql
    SELECT EXTRACT(DOW FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 5
    ```

- `doy`

  - : The day of the year (1–365/366).

    ```sql
    SELECT EXTRACT(DOY FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 47
    ```

- `epoch`

  - : For `timestamp with time zone` values, the number of seconds since 1970-01-01 00:00:00 UTC (can be negative). For `date` and `timestamp` values, the number of seconds since 1970-01-01 00:00:00 local time. For `interval` values, the total number of seconds in the interval.

    ```sql
    SELECT EXTRACT(EPOCH FROM TIMESTAMP WITH TIME ZONE '2001-02-16 20:38:40.12-08');
    Result: 982384720.12

    SELECT EXTRACT(EPOCH FROM INTERVAL '5 days 3 hours');
    Result: 442800
    ```

    To convert an epoch value back to a timestamp, use [`to_timestamp`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-timestamp.md).

    ```sql
    SELECT to_timestamp(982384720.12);
    Result: 2001-02-17 04:38:40.12+00
    ```

- `fiscal_month`

  - : The month within the fiscal year (1–12).

    ```sql
    SELECT EXTRACT(FISCAL_MONTH FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 2
    ```

- `fiscal_quarter`

  - : The quarter within the fiscal year (1–4).

    ```sql
    SELECT EXTRACT(FISCAL_QUARTER FROM TIMESTAMPTZ '2001-02-16 20:38:40');
    Result: 1
    ```

- `fiscal_week`

  - : The week within the fiscal year (1–54).

    ```sql
    SELECT EXTRACT(FISCAL_WEEK FROM TIMESTAMP '2001-12-16 20:38:40');
    Result: 50
    ```

- `fiscal_year`

  - : The fiscal year.

    ```sql
    SELECT EXTRACT(FISCAL_YEAR FROM TIMESTAMP '2001-12-16 20:38:40');
    Result: 2001
    ```

- `hour`

  - : The hour field (0–23).

    ```sql
    SELECT EXTRACT(HOUR FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 20
    ```

- `isodow`

  - : The day of the week as Monday (`1`) to Sunday (`7`). This is identical to `dow` except for Sunday.

    ```sql
    SELECT EXTRACT(ISODOW FROM TIMESTAMP '2001-02-18 20:38:40');
    Result: 7
    ```

- `isoyear`

  - : The ISO 8601 week-numbering year that the date falls in (not applicable to intervals). Each ISO 8601 week-numbering year begins with the Monday of the week containing January 4. In early January or late December, the ISO year can differ from the Gregorian year. See the `week` field for more information.

    ```sql
    SELECT EXTRACT(ISOYEAR FROM DATE '2006-01-01');
    Result: 2005

    SELECT EXTRACT(ISOYEAR FROM DATE '2006-01-02');
    Result: 2006
    ```

- `localized_week`

  - : The week within the year with a custom start date, determined by the `first_day_of_localized_week` and `minimal_days_in_localized_first_week` parameters. See [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md) for a detailed explanation and examples.

- `microseconds`

  - : The seconds field, including fractional parts, multiplied by 1,000,000.

    ```sql
    SELECT EXTRACT(MICROSECONDS FROM TIME '17:12:28.5');
    Result: 28500000
    ```

- `millennium`

  - : The millennium. Years in the 1900s are in the second millennium. The third millennium started January 1, 2001.

    ```sql
    SELECT EXTRACT(MILLENNIUM FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 3
    ```

- `milliseconds`

  - : The seconds field, including fractional parts, multiplied by 1000.

    ```sql
    SELECT EXTRACT(MILLISECONDS FROM TIME '17:12:28.5');
    Result: 28500
    ```

- `minute`

  - : The minutes field (0–59).

    ```sql
    SELECT EXTRACT(MINUTE FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 38
    ```

- `month`

  - : For `timestamp` values, the number of the month within the year (1–12). For `interval` values, the number of months, modulo 12 (0–11).

    ```sql
    SELECT EXTRACT(MONTH FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 2

    SELECT EXTRACT(MONTH FROM INTERVAL '2 years 3 months');
    Result: 3

    SELECT EXTRACT(MONTH FROM INTERVAL '2 years 13 months');
    Result: 1
    ```

- `quarter`

  - : The quarter of the year (1–4) that the date is in.

    ```sql
    SELECT EXTRACT(QUARTER FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 1
    ```

- `second`

  - : The seconds field, including fractional parts (0–59; can be 60 on leap seconds).

    ```sql
    SELECT EXTRACT(SECOND FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 40

    SELECT EXTRACT(SECOND FROM TIME '17:12:28.5');
    Result: 28.5
    ```

- `timezone`

  - : The time zone offset from UTC, measured in seconds. Positive values correspond to time zones east of UTC, and negative values correspond to zones west of UTC.

- `timezone_hour`

  - : The hour part of the time zone offset.

- `timezone_minute`

  - : The minute part of the time zone offset.

- `week`

  - : The number of the ISO 8601 week-numbering week of the year. ISO weeks start on Mondays, and the first week of a year contains January 4 of that year. For example, the first Thursday of a year is in week 1 of that year. In the ISO week-numbering system, early January dates can fall in the 52nd or 53rd week of the previous year, and late December dates can fall in the first week of the next year. For example, `2005-01-01` is part of the 53rd week of 2004, `2006-01-01` is part of the 52nd week of 2005, and `2012-12-31` is part of the first week of 2013. Use the `isoyear` field together with `week` to get consistent results.

    ```sql
    SELECT EXTRACT(WEEK FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 7
    ```

- `year`

  - : The year field. There's no `0 AD`, so subtract `BC` years from `AD` years with care.

    ```sql
    SELECT EXTRACT(YEAR FROM TIMESTAMP '2001-02-16 20:38:40');
    Result: 2001
    ```

## Related Documentation

- [DATE_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md)
- [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.md)
- [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md)
- [Formatting Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/formatting-func.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
