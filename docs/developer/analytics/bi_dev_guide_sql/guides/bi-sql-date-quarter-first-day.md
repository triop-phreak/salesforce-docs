---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f787fe71b29b5e57c08a5d282200cf6e3eef92ad39a9f35625455ab4ebe2ccdf
title: quarter_first_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-quarter-first-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-quarter-first-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03dcabaaae0db24ad7dd402e439a1d1b2401f8e2711b4f2a6ba53175a838e853
products:
  - CRM Analytics
---

# quarter_first_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the quarter that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", quarter_first_day(OrderDate) as "quarter_first_day" FROM "dates_sample_data";
```

| date                | quarter_first_day   |
| ------------------- | ------------------- |
| 2015-01-21 15:30:00 | 2015-01-01 00:00:00 |
| 2015-01-21 00:00:00 | 2015-01-01 00:00:00 |
| 2015-01-31 10:00:30 | 2015-01-01 00:00:00 |
| 2015-02-03 15:30:00 | 2015-01-01 00:00:00 |
| 2016-01-21 23:59:59 | 2016-01-01 00:00:00 |
| 2015-10-31 23:59:59 | 2015-10-01 00:00:00 |
| 2015-12-03 00:00:00 | 2015-10-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
