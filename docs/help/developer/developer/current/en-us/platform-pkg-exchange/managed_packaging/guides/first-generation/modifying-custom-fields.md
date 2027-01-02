---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26d968cc2a6b4576f6e0bb00c50a66fd815ec9a1731001f52e893510e93a2e93
title: Modifying Custom Fields after a Package Is Released
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/modifying-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/modifying-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51ed03b759c8947fecf7edb5b07765209fcd77ad8799897d4a294e2fb6f2a7cc
products:
  - AppExchange
---

# Modifying Custom Fields after a Package Is Released

The following changes are allowed to custom fields in a package, after it’s released.

| Availability                        |
| ----------------------------------- |
| Available in: **Developer** Edition |

- The length of a text field can be increased or decreased.
- The number of digits to the left or right of the decimal point in a number field can be increased or decreased.
- A required field can be made non-required and vice versa. If a default value was required for a field, that restriction can be removed and vice versa.
