---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d18266a90b2fb3acba9b34a78366235fb2389702387743d16aaa9eec2c969422
title: regr_slope()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-aggregate-regr-slope.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-aggregate-regr-slope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73c4bc31ca52273397a73c90ee1fd0c4b7a542d7b9349065808f075231d25715
products:
  - CRM Analytics
---

# regr_slope()

Returns the slope of a regression line between two numerical fields.

`regr_slope()` follows this syntax.

```nolang
SELECT regr_slope(FIELD1, FIELD2)
FROM DATASET;
```
