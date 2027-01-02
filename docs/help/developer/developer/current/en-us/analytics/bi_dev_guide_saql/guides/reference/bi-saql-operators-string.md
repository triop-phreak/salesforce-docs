---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ea7c1e2702e978ca4635b5d691b43e4fe385cdefac7f6de3385d1882352c860
title: String Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-operators-string.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-string.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd588a55dec0702e5e3d7b72605f125b1e292540434368f0c629586e62308b09
products:
  - CRM Analytics
---

# String Operators

To concatenate strings, use the plus sign (+).

| Operator | Description |
| -------- | ----------- |
| `+`      | Concatenate |

## Example

To combine the year, month, and day into a value that’s called `CreatedDate`:

`q = foreach q generate Id as Id, Year + "-" + Month + "-" + Day as CreatedDate;`
