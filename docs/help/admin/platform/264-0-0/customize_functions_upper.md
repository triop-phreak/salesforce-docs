---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3374631db9641441a543ca13e761c9e34e5e54bc8d9a8d33afa282ea53796bf9
title: UPPER
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_upper.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_upper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a834614244f6cf0ef443ec62d2043efb6e5b1c76adb8a16c1ac2fb2f5349e8e2
description: Converts all letters in the specified text string to uppercase.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# UPPER

Converts all letters in the specified text string to uppercase.

Any characters that are not letters are unaffected by this function. Locale rules are applied if a locale is provided.

## Use

`UPPER(text, [locale])` and replace text with the field or expression you wish to convert to uppercase, and locale with the optional two-character ISO language code or five-character locale code, if available.

![MYCOMPANY.COM Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

MYCOMPANY.COM Example

`UPPER("mycompany.com")` returns “MYCOMPANY.COM.”

![MYCOMPANY.COM 123 Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

MYCOMPANY.COM 123 Example

`UPPER("Mycompany.com 123")` returns “MYCOMPANY.COM 123.”

![Turkish Language Locale Rules Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Turkish Language Locale Rules Example

The Turkish language has two versions of the letter i: one dotted and one dotless. The locale rules for Turkish require the ability to capitalize the dotted i, and allow the dotless I to be lowercase. To correctly use the `UPPER()` function with the Turkish language locale, use the Turkish locale code `tr` in the `UPPER()` function as follows:

`UPPER(text, "tr")`

Using this locale code ensures that Salesforce doesn’t transform any dotted i in the text to a dotless I.