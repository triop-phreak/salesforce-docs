---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48d75377c036fa3f6c0ab2570cad47eb95eb53030630b2463ce8e2e63cac7f03
title: String Literals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-string-literals.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-string-literals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9feb20c98b1ebad56e63a3ce84d4fad6dd4e7c6e4817f4881f50c02dba23d48c
products:
  - CRM Analytics
---

# String Literals

A string is a set of characters inside double quotes (").

Example: `"This is a string."`

This example uses valid syntax:

```nolang
accounts = load "Data";
opps = load "0Fcyy000000002qCAA/0Fcyy000000002WCAQ";
c = group accounts by 'Year', opps by 'Year';
d = foreach c generate opps.Year as 'Year';
e = filter d by Year == "2002";
```

**note:** Identifiers are either unquoted or enclosed in single quotation marks.
