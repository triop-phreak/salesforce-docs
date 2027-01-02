---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8495394e85e70e65078b070cdf71045ffb20a33e17ea233b80a5e3c94a0096b8
title: radians({n})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-math-radians.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-math-radians.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da24560d7b016cf64dd56502e0c920b7b562b96aa459744bf9bba7f7fbcf16cc
products:
  - CRM Analytics
---

# radians({n})

Returns the radians value of `{n}` degrees. `{n}` can be any real number in the range of -1e308 \<= `{n}` \<= 1e308. If `null` is passed as an argument, `radians()` returns `null`.

`radians({n})` takes the following syntax.

```nolang
SELECT RADIANS(N) as ALIAS
FROM DATASET;
```

## Example

This example returns the radians of 90 degrees.

```nolang
SELECT RADIANS(90) as radiansValue
FROM "Opportunity"
LIMIT 1;
```

| radiansValue |
| ------------ |
| 1.57079      |
