---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe46225f3e7ff639f228410ec18c8a5aab9729a628a9e96aee7ddd4e4e75d536
title: asin(n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-asin.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-asin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12b29bfffbdddc78b848af4562a3a3f201ce1428e47131dff78e12fb54fe1928
products:
  - CRM Analytics
---

# asin(n)

Returns the arcsine value of radians value _n_. _n_ can be any real numeric value in the range of -1 \<= _n_ \<= 1. If `null` is passed as an argument, `asin()` returns `null`.This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate asin(radians) as arcsine;
```
