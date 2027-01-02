---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6117d280c1c2d0dfcfdad28b9043e4e8e32a8d8a7ce1b97ed59a70068ff9cebb
title: fiscal_month_first_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-fiscal-month-first-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-month-first-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddb3e1c29321b3b77c9480b2268820385227ee30edff2f2bd28405f90d007530
products:
  - CRM Analytics
---

# fiscal_month_first_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the fiscal month that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", fiscal_month_first_day(OrderDate) as "fiscal_month_first_day" FROM "dates_sample_data";
```

| date                | fiscal_month_first_day |
| ------------------- | ---------------------- |
| 2015-01-21 15:30:00 | 2015-01-01 00:00:00    |
| 2015-01-21 00:00:00 | 2015-01-01 00:00:00    |
| 2015-01-31 10:00:30 | 2015-01-01 00:00:00    |
| 2015-02-03 15:30:00 | 2015-02-01 00:00:00    |
| 2016-01-21 23:59:59 | 2016-01-01 00:00:00    |
| 2015-10-31 23:59:59 | 2015-10-01 00:00:00    |
| 2015-12-03 00:00:00 | 2015-12-01 00:00:00    |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00    |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00    |
