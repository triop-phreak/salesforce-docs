---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c830bc878bac914d327ed1689eede3eee2376b6f8b3ba619d49cd520b60073a0
title: stddev_pop()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-aggregate-stddev-pop.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-aggregate-stddev-pop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45c1cfd2c37da47e2e9bbee08fa703e4aea4938373ffc9fe6d683c12cfcb76dc
products:
  - CRM Analytics
---

# stddev_pop()

Returns the population standard deviation of the values in a field. Accepts measure fields as input. This function does not accept expressions.

`stddev_pop()` follows this syntax.

```nolang
SELECT stddev_pop(FIELD1, FIELD2)
FROM DATASET;
```
