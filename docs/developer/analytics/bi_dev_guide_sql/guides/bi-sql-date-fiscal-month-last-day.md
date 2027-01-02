---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5ce6afdecb63304999008307a2d7b1baf3266606e2e994c95ade43ca6de54f
title: fiscal_month_last_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-fiscal-month-last-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-month-last-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec34f3a3091af2c7a6b08a9961a182bba24fcc798c8244aa3ebf0fb36d71551d
products:
  - CRM Analytics
---

# fiscal_month_last_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the month that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", fiscal_month_last_day(OrderDate) as "fiscal_month_last_day" FROM "dates_sample_data";
```

| date                | fiscal_month_last_day |
| ------------------- | --------------------- |
| 2015-01-21 15:30:00 | 2015-01-31 00:00:00   |
| 2015-01-21 00:00:00 | 2015-01-31 00:00:00   |
| 2015-01-31 10:00:30 | 2015-01-31 00:00:00   |
| 2015-02-03 15:30:00 | 2015-02-28 00:00:00   |
| 2016-01-21 23:59:59 | 2016-01-31 00:00:00   |
| 2015-10-31 23:59:59 | 2015-10-31 00:00:00   |
| 2015-12-03 00:00:00 | 2015-12-31 00:00:00   |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00   |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00   |
