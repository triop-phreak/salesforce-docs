---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25370817478e684eeddb6437cb714999eb4bfe227b8420fc80bc8ff9ec8f46fd
title: fiscal_year_last_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-fiscal-year-last-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-fiscal-year-last-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9704dac5859efe22d187dcd66f844fda28eacf8d65f1b971ac9df8d88258d783
products:
  - CRM Analytics
---

# fiscal_year_last_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the last day of the fiscal year that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", fiscal_year_last_day(OrderDate) as "fiscal_year_last_day" FROM "dates_sample_data";
```

| date                | fiscal_year_last_day |
| ------------------- | -------------------- |
| 2015-01-21 15:30:00 | 2015-01-31 00:00:00  |
| 2015-01-21 00:00:00 | 2015-01-31 00:00:00  |
| 2015-01-31 10:00:30 | 2015-01-31 00:00:00  |
| 2015-02-03 15:30:00 | 2016-01-31 00:00:00  |
| 2016-01-21 23:59:59 | 2016-01-31 00:00:00  |
| 2015-10-31 23:59:59 | 2016-01-31 00:00:00  |
| 2015-12-03 00:00:00 | 2016-01-31 00:00:00  |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00  |
| 2016-01-11 03:30:00 | 2016-01-31 00:00:00  |
