---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cbda3b4b9a5dacdebbc2c83db669089b00c8218d4cc1d9f11fbe10102239272
title: chr({int})
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sql/guides/bi-sql-string-chr.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sql/guide/bi-sql-string-chr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f85dd5c31bba7a17c1ae2713df1039243e42599a6c5ac358378a78f6373e3107
products:
  - CRM Analytics
---

# chr({int})

Returns the UTF-8 character for integer `n`. Returns `null` if `{n}` is `null`.

## Example

This example returns the character value of 67.

```nolang
SELECT CHR(67) as "charValue"
FROM "Superstore"
LIMIT 1;
```

| charValue |
| --------- |
| C         |
