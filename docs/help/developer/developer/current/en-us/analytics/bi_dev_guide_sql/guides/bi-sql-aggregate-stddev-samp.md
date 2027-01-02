---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c0702e4259ac706ff03be34b514e02da159e3fdcd0d5f3a4c1d8e4d3641b50b
title: stddev_samp()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-aggregate-stddev-samp.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-aggregate-stddev-samp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f8bab4bf5d87311d4f83cf8503812060aa038846627db150a3d075bed44c8d8
products:
  - CRM Analytics
---

# stddev_samp()

Returns the standard deviation of values in a field. Accepts measure fields as input. This function does not accept expressions.

`stddev_samp()` follows this syntax.

```nolang
SELECT stddev_pop(FIELD1, FIELD2)
FROM DATASET;
```
