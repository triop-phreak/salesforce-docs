---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34be2a3f60819785870f79903c15b6cb66a8233b1dcf36b301fe16d4551f67ca
title: month_first_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-month-first-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-month-first-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 930a5520584a2adb70453fdb8b2749dddc6a339a44a19d6d3ffe9174c760af59
products:
  - CRM Analytics
---

# month_first_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy object as input. Returns an object of the same type that corresponds to the first day of the month that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", month_first_day(OrderDate) as "month_first_day" FROM "dates_sample_data";
```

| date                | month_first_day     |
| ------------------- | ------------------- |
| 2015-01-21 15:30:00 | 2015-01-01 00:00:00 |
| 2015-01-21 00:00:00 | 2015-01-01 00:00:00 |
| 2015-01-31 10:00:30 | 2015-01-01 00:00:00 |
| 2015-02-03 15:30:00 | 2015-02-01 00:00:00 |
| 2016-01-21 23:59:59 | 2016-01-01 00:00:00 |
| 2015-10-31 23:59:59 | 2015-10-01 00:00:00 |
| 2015-12-03 00:00:00 | 2015-11-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
