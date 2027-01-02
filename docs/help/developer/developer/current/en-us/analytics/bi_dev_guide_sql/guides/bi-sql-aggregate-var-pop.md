---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbee3e86df88b12e0bb097db0a6701f82efb6f8cc4d7bb3a04e67e0442f2aced
title: var_pop()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-aggregate-var-pop.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-aggregate-var-pop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 116e16e6e6709a951b0208b9d437499f344d468f3df58fc881292b77528a579d
products:
  - CRM Analytics
---

# var_pop()

Returns the population variance of the values in a field. Accepts measure fields as input. This function does not accept expressions.

`var_pop()` follows this syntax.

```nolang
SELECT var_pop(FIELD1, FIELD2)
FROM DATASET;
```
