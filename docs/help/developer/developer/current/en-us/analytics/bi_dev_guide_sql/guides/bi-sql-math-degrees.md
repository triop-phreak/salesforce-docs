---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62779c0774c2c7f5e6ea59c528ebf54d0e5cf27e69f5247b9de11e2577a5233a
title: degrees({n})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-math-degrees.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-math-degrees.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba0d254442d837756fa935f03e32f38220d0e6adde0432e4eaf71ed97dc30962
products:
  - CRM Analytics
---

# degrees({n})

Returns the degrees value of `{n}` radians. `{n}` can be any real number in the range of -1e308 \<= `{n}` \<= 1e308. If `null` is passed as an argument, `radians()` returns `null`.

`degrees({n})` takes the following syntax.

```nolang
SELECT DEGREES(N) as ALIAS
FROM DATASET;
```

## Example

This example returns the degrees of 1.57079 radians.

```nolang
SELECT DEGREES(1.57079) as degreesValue
FROM "Opportunity"
LIMIT 1;
```

| degreesValue |
| ------------ |
| 90           |
