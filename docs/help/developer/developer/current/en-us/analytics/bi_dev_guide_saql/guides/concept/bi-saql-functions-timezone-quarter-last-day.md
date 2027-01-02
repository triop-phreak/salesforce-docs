---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ec8e4b558c65693275e9368726ebdefae964574ca198c7ca90b5f47f65d6016
title: quarter_last_day(date)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-functions-timezone-quarter-last-day.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone-quarter-last-day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4876f4a26625710adb852a1dd000a4d14694c8d1094e13e2ede230c6e756f7d0
products:
  - CRM Analytics
---

# quarter_last_day(date)

Returns the date of the last day of the quarter for a specific date.

```nolang
q = foreach q generate quarter_last_day('BillDate') as "Quarter Last Day";
```
