---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 404a1a6c238a2a265cc1a9dd157c55cf441365014dc723e77cf3d52be8515f8c
title: year_days(date)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-functions-timezone-year-days.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone-year-days.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e4c32943ffe0b7c69dcfefa41793d7309c3cadbddb6300f4fdc2d7ee1f3bfb
products:
  - CRM Analytics
---

# year_days(date)

Returns the number of days in the year for a specific date.

```nolang
q = foreach q generate year_days(BillDate) as "Days in Billing Year";
```
