---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1129e699e688ee02724cdc55fd12e6b5bc2565c3b3c9a7dd5c4fbbf7bfac10c1
title: pi()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-math-pi.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-math-pi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 379ae75d238e1743ce347b80e5e9c2ff359b875ea357f7769634f9b6634880ca
products:
  - CRM Analytics
---

# pi()

Returns the value of π, where π=3.14139265. This function can only be used in a `foreach` statement.

## Example

```nolang
q = foreach q generate pi() as pi;
```
