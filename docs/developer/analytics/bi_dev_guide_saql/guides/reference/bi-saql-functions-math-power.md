---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76a50790d79bac1f76fac473bdc1475cddfc3b84266d5b415b18c976a31991f7
title: power(m, n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-power.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-power.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4049d87e080a6f13600082eaa8cce3c085887c7877a976b6bc22b4f9d1946c21
products:
  - CRM Analytics
---

# power(m, n)

Returns _m_ raised to the _n_th power. \_m_, _n_ can be any numeric value in the range of -1e308 \<= _m_, _n_ \<= 1e308. Returns `null` if _m_ = 0 and _n_ \< 0. This function can only be used in a `foreach` statement.

- If _m_ = 0, _n_ must be a non-negative value.
- If _m_ \< 0, _n_ must be an integer value.
- The result of power(_m_, _n_) must be within the range expressed by a float64 number.

## Example

```nolang
q = foreach q generate power(length, 2) as area, length;
q = filter q by power(length, 2) > 10;
```
