---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42aaff8d046c7feddea5b6a47370b6e2e5e9256f7a8cd1802eb7ee562e854b82
title: quarter_days(date)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-functions-timezone-quarter-days.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone-quarter-days.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bd5748c99228db774fb6edfda0344d05e6a6ad33257f1342defa8958adc66cb
products:
  - CRM Analytics
---

# quarter_days(date)

Returns the number of days in the quarter for a specific date.

```nolang
q = foreach q generate quarter_days(BillDate) as "Days in Billing Quarter";
```
