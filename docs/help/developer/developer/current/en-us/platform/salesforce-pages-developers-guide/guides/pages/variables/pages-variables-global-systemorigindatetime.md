---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28e4ca6c821535fb88b136b6f1d880edba75b22cce10ed9fe8afc3920340b251
title: $System.OriginDateTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-systemorigindatetime.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-systemorigindatetime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6cd8cc177208604920402d0d887cc9d69b18e3b9b1eccf2a2fe6c7563b36886
products:
  - Salesforce Platform
---

# $System.OriginDateTime

A global merge field that represents the literal value of 1900-01-01 00:00:00.

## Usage

Use this global variable when performing date/time offset calculations, or to assign a literal value to a date/time field.

## Example

The following example calculates the number of days that have passed since January 1, 1900:

```nolang
{!NOW() - $System.OriginDateTime}
```

