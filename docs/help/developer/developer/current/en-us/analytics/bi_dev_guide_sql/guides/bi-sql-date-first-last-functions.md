---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd904d673521463dd4a4d4a5f15afe0a11708e21222d9e6fda5c070bda15c6ad
title: First and Last Day in the Week, Month, Quarter or Year Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-first-last-functions.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-first-last-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1650cb8664cd0ceddc5e04d8e3d9e5ce5867da947736547252746337f88af6e
products:
  - CRM Analytics
---

# First and Last Day in the Week, Month, Quarter or Year Functions

Use the following functions to find the first and last week, month, quarter, or year for both standard and fiscal calendars. These functions accept `DateTime`, `DateOnly`, and legacy input values. They return the same type as the input value.

Date position functions take this syntax.

```nolang
SELECT FUNCTIONNAME(DATE) AS DATEALIAS FROM DATASET;
```

- **[week_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-week-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day (Sunday) of the week that contains the specified date.

- **[fiscal_week_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-week-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day (Monday) of the fiscal week that contains the specified date.

- **[month_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-month-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy object as input. Returns an object of the same type that corresponds to the first day of the month that contains the specified date.

- **[fiscal_month_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-month-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the fiscal month that contains the specified date.

- **[quarter_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-quarter-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the quarter that contains the specified date.

- **[fiscal_quarter_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-quarter-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the fiscal quarter that contains the specified date. By default, the first fiscal quarter is defined as February, March, April. The second quarter is May, June, July. The third is August, September, October. The fourth is November, December, January.

- **[year_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-year-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the year that contains the specified date.

- **[fiscal_year_first_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-year-first-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the fiscal year that contains the specified date. By default, the fiscal year begins on February 1.

- **[week_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-week-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day (Saturday) of the week that contains the specified date.

- **[fiscal_week_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-week-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day (Sunday) of the fiscal week that contains the specified date.

- **[month_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-month-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the month that contains the specified date.

- **[fiscal_month_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-month-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the month that contains the specified date.

- **[quarter_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-quarter-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the quarter that contains the specified date.

- **[fiscal_quarter_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-quarter-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the fiscal quarter that contains the specified date.

- **[year_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-year-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the year that contains the specified date.

- **[fiscal_year_last_day(date)](https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-year-last-day.md)**


    Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the fiscal year that contains the specified date.
