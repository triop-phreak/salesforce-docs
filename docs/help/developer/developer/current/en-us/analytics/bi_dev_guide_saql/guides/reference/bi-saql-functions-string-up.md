---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca5afe911106169fdc577e5dcfbf6246e993a06282384ba37cd7425547f10cb8
title: upper()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-string-up.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-string-up.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef8a2f0476ed8fd24eac2c131c0e4f68aa973bc7e8abdb6c9c8a54bbbd40c696
products:
  - CRM Analytics
---

# upper()

Returns a copy of the string with all characters in upper case.

## Syntax

`upper`(_string_)

## Usage

Returns `null` if _string_ is `null`.

## Example

```nolang
upper("java") == "JAVA"
```
