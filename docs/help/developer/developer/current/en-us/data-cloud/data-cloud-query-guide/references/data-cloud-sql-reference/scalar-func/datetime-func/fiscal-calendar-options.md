---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eb8dff3a72bb53455fb29c8d2d605fbfcbb15fd2c781dd03e842b5b8635ac5e
title: Fiscal Calendar Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/fiscal-calendar-options.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/fiscal-calendar-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea09ab45aa9f09659d24d65f524b819613e48561faccd137c35718255c94d566
products:
  - Data 360
---

# Fiscal Calendar Options

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Fiscal calendar options configure standard or custom fiscal years in a query. A fiscal calendar can differ from the standard calendar to match your business needs.

You can use fiscal calendar options in the [`EXTRACT` and `date_part`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md), [`DATE_TRUNC`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md), [`DATEDIFF`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datediff.md), [`DATE_ADD`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-add.md), and [`TO_CHAR`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/to-char.md) functions when the field is a fiscal date unit:

```sql
fiscal_week
fiscal_month
fiscal_quarter
fiscal_year
```

## Standard Fiscal Calendar Options

- `fiscal_year_start_month => <value>`: The first month of your fiscal year. Default: `1` (January). For example, if the fiscal year starts in February, `<value>` is `2`.

- `first_day_of_fiscal_week => <value>`: The first day of your fiscal week. Default: `1` (Monday). For example, if the fiscal year starts in January and `<value>` is `1` (Monday), `fiscal_week` for the date `2023-01-02` returns `2`, because `2023-01-01` is a Sunday, making `2023-01-02` the second week of the fiscal year.

- `use_start_date_as_fiscal_year_name => <value>`: Sets the naming of your fiscal year to the current year or the next year. Default: `true`. For example, the fiscal year starting at `2020-04-01` is 2020 if `<value>` is `true`. If `<value>` is `false`, the fiscal year is 2021.

## Custom Fiscal Calendar Options

- `fiscal_period_table => TABLE(<table_expression>)`: Uses a custom fiscal calendar that you define in a `<table_expression>`. The `<table_expression>` is a lookup table that maps each day to its fiscal periods. It has these columns:

```sql
DayDate__c                      date    -- The calendar date (lookup key for the table)
YearNumber__c                   int     -- The fiscal year number (for example, 2025)
QuarterNumber__c                int     -- Fiscal quarter within the year (1-4)
MonthNumber__c                  int     -- Fiscal month within the year (for example, 1-12 or 1-13)
WeekNumber__c                   int     -- Fiscal week within the year
FiscalYearFirstDayDate__c       date    -- First day of the fiscal year
FiscalQuarterFirstDayDate__c    date    -- First day of the fiscal quarter
FiscalMonthFirstDayDate__c      date    -- First day of the fiscal month
FiscalWeekFirstDayDate__c       date    -- First day of the fiscal week
RunningYearNumber__c            int     -- Absolute year index (1, 2, 3, ...)
RunningQuarterNumber__c         int     -- Absolute quarter index (1, 2, 3, ...)
RunningMonthNumber__c           int     -- Absolute month index (1, 2, 3, ...)
RunningWeekNumber__c            int     -- Absolute week index (1, 2, 3, ...)
```

## Considerations

- You can't combine standard and custom fiscal calendar options.
- In Data 360, functions use the fiscal calendar configured in your org by default. If you haven't configured a calendar, the function uses a standard fiscal calendar with the default values.

## Examples

### Extract a Fiscal Week with a Custom Week Start

```sql
SELECT EXTRACT(fiscal_week FROM timestamp '2000-01-02 20:38:40', first_day_of_fiscal_week => 7);
```

Returns `2`.

### Extract a Fiscal Year with a Custom Start Month

```sql
SELECT EXTRACT(fiscal_year FROM timestamp '2000-02-16 20:38:40', fiscal_year_start_month => 3);
```

Returns `1999`.

### Extract a Fiscal Year by Its End-Date Name

```sql
SELECT EXTRACT(fiscal_year FROM timestamp '2000-02-16 20:38:40', use_start_date_as_fiscal_year_name => false);
```

Returns `2001`.

### Measure a Fiscal-Year Difference

```sql
SELECT DATEDIFF('fiscal_year', date '2025-02-01', date '2025-03-01', fiscal_year_start_month => 3);
```

Returns `1`.

## Related Documentation

- [EXTRACT and date_part](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [DATE_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.md)
- [DATEDIFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datediff.md)
- [DATE_ADD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-add.md)
- [TO_CHAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/formatting-func/to-char.md)
- [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/localized-week-options.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
