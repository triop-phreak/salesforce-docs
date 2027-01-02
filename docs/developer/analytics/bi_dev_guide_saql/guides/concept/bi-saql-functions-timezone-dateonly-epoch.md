---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d28e5384b84dbfb32aabf8486a8fcab4e6e7e0c374898e742af5c984a8db6846
title: toDateOnly(epoch)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/concept/bi-saql-functions-timezone-dateonly-epoch.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-timezone-dateonly-epoch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd847f624dd9824e1beeb0915f4e10f652722d57ee7dadb58f1867a96eaa2f1e
products:
  - CRM Analytics
---

# toDateOnly(epoch)

Converts an epoch to a `DateOnly` type.

```nolang
q = foreach q generate toDateOnly(epoch) as "DateTime";
```
