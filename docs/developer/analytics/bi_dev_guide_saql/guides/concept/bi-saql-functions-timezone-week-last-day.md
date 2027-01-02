---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 998ccd532d803b6b3a330bd85738dac5b869c2c42bbd6e8cf707033890f8fe05
title: week_last_day(date)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-functions-timezone-week-last-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone-week-last-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75bc7bb0e18a7bf008979281b1d3150b6873acf58fb93b0ebdc05bade6cb846a
products:
  - CRM Analytics
---

# week_last_day(date)

Returns the date of the last day of the week for a specific date.

```nolang
q = foreach q generate week_last_day('BillDate') as "Week Last Day";
```
