---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a5adcd0114996cc79ba3e145b7d41024399730569b23a36ae13345eab963198
title: asin({n})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-math-asin.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-math-asin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6426cb47a35a3d5e6b848968a30af7905829c6004e3a0e5460d92a9561c4139b
products:
  - CRM Analytics
---

# asin({n})

Returns the arcsine value of radians value `{n}`. `{n}` can be any real number in the range of -1 \<= `{n}` \<= 1. If `null` is passed as an argument, `sin()` returns `null`.

`asin({n})` takes the following syntax.

```nolang
SELECT ASIN(N) as ALIAS
FROM DATASET;
```

## Example

This example takes the arcsine of 35 degrees.

```nolang
SELECT ASIN(RADIANS(35)) as asinValue
FROM "Opportunity"
LIMIT 1;
```

| asinValue |
| --------- |
| 0.60746   |
