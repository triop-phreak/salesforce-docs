---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc75cae7ce87f236a62f1661e01f52107bfe687eb728edf51e24ecb0fd3a6f89
title: cos(n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-cos.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-cos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce6a4ccae4b921f83fcf426d6b191cf84ac9dac51e968b260f4f69f704d2e12d
products:
  - CRM Analytics
---

# cos(n)

Returns the cosine value of radians value _n_. _n_ can be any real numeric value in the range of -1e308 \<= _n_ \<= 1e308. If `null` is passed as an argument, `cos()` returns `null`. This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate cos(radians) as cosine;
```
