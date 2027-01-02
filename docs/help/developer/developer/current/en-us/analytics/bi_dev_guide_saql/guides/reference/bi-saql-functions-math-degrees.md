---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e2bb519e62f7fbf18f4b347d7bd79ff2b2e780f7a51413ef39e45ab276d1cc4
title: degrees(n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-degrees.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-degrees.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7a2cefbbacf89fc4930a1d4d7276b7ced66e7890e88563a60515b6c2972e926
products:
  - CRM Analytics
---

# degrees(n)

Returns the degrees value of a radians value _n_. _n_ can be any real numeric value in the range of -1e308 \<= _n_ \<= 1e308. If `null` is passed as an argument, `degrees()` returns `null`. This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate degrees(radians) as degrees;
```
