---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4410cb9d70de6b5ea1a1a5ca79ada7303f94af97da4d5bcd42e584820f9cfe7
title: len()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-functions-string-len.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-string-len.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2803a28d2bf17b670faed79fd7df605f883501533ccb556dd0c503d9fb1273
products:
  - CRM Analytics
---

# len()

Returns the number of characters in the string.

## Syntax

`len`(_string_)

## Usage

Leading and trailing whitespace characters are included in the length returned. Returns `null` if _string_ is `null`.

## Example

```nolang
len("starfox") == 7
len(" rocket ") == 8
len("謝") == 1
len("") == 0
```
