---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cc908990e383c2112e12bd4b772f80c7fd299b282ba079e1166e4bf6fcbb8c3
title: sign(n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-sign.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-sign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fc4be809702fb66e281bd592734e261e19867abc5bc6e64569f5a4f1e180e90
products:
  - CRM Analytics
---

# sign(n)

Returns 1 if the numeric value, _n_ is positive. It returns -1 if the _n_ is negative, and 0 if _n_ is 0. _n_ can be any real numeric value in the range of -1e308 \<= _n_ \<= 1e308. If `null` is passed as an argument, `sign()` returns `null`. This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate sign(value) as value;
```
