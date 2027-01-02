---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39cbae4c9ec6b64e6b102e12a43cb68a12cb2422f7b037277fb91dd35eb67708
title: radians(n)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-radians.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-radians.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eea8f4fd15c27fedf66b7ad3e8a2e6fe5b473e47f83631eb379b1d80871f75ba
products:
  - CRM Analytics
---

# radians(n)

Returns the radians value of a degrees value _n_. _n_ can be any real numeric value in the range of -1e308 \<= _n_ \<= 1e308. If `null` is passed as an argument, `radians()` returns `null`. This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate radians(degrees) as radians;
```
