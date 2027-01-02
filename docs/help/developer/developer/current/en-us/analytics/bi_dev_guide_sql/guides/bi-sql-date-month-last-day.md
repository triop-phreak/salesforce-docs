---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cea8637d1a53313fe6f8dc3c7909cfa058744916d1fffd821c092c7632328d9c
title: month_last_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-month-last-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-month-last-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20339d5d7a6a47def356b14ca98371d3229a085a714a2b72e51dd3185c6dbf09
products:
  - CRM Analytics
---

# month_last_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the month that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", month_last_day(OrderDate) as "month_last_day" FROM "dates_sample_data";
```

| date                | month_last_day      |
| ------------------- | ------------------- |
| 2015-01-21 15:30:00 | 2015-01-31 00:00:00 |
| 2015-01-21 00:00:00 | 2015-01-31 00:00:00 |
| 2015-01-31 10:00:30 | 2015-01-31 00:00:00 |
| 2015-02-03 15:30:00 | 2015-02-28 00:00:00 |
| 2016-01-21 23:59:59 | 2016-01-31 00:00:00 |
| 2015-10-31 23:59:59 | 2015-10-31 00:00:00 |
| 2015-12-03 00:00:00 | 2015-12-31 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00 |
