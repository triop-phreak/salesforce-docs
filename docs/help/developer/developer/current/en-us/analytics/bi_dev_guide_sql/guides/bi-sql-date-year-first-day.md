---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cda5de7ddc15aa422f4b27cb299e66bcfa786fb0e28cae5e52d68cf78ce4d5b0
title: year_first_day({date})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-date-year-first-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-date-year-first-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d7da381fca18682c8ee1397cbece63504909cf8e915b1c0519451760c6a3fe
products:
  - CRM Analytics
---

# year_first_day({date})

Accepts a `DateTime`, `DateOnly`, or legacy Date object as input. Returns an object of the same type that corresponds to the first day of the year that contains the specified date.

## Example

```nolang
SELECT OrderDate as "date", year_first_day(OrderDate) as "year_first_day" FROM "dates_sample_data";
```

| date                | year_first_day      |
| ------------------- | ------------------- |
| 2015-01-21 15:30:00 | 2015-01-01 00:00:00 |
| 2015-01-21 00:00:00 | 2015-01-01 00:00:00 |
| 2015-01-31 10:00:30 | 2015-01-01 00:00:00 |
| 2015-02-03 15:30:00 | 2015-01-01 00:00:00 |
| 2016-01-21 23:59:59 | 2016-01-01 00:00:00 |
| 2015-10-31 23:59:59 | 2015-01-01 00:00:00 |
| 2015-12-03 00:00:00 | 2015-01-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
| 2016-01-11 03:30:00 | 2016-01-01 00:00:00 |
