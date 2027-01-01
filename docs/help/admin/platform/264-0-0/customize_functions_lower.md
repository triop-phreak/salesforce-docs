---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38f99c7e47c9641b055041cf2eb4aa48bd6defcd990ecd26e1ff40e32209357a
title: LOWER
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_lower.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_lower.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 707af30b495f733390ac834dafa7b12941767343766c07b6527d5a6b8d4d0ad8
description: Converts all letters in the specified text string to lowercase. Any characters that are not letters are unaffected by this function. Locale rules are applied if a locale is provided.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# LOWER

Converts all letters in the specified text string to lowercase. Any characters that are not letters are unaffected by this function. Locale rules are applied if a locale is provided.

## Use

`LOWER(text, [locale])` and replace text with the field or text you wish to convert to lowercase, and locale with the optional two-character ISO language code or five-character locale code, if available.

![MYCOMPANY.COM Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

MYCOMPANY.COM Example

`LOWER("MYCOMPANY.COM")` returns “mycompany.com.”

![Ticker Symbol Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Ticker Symbol Example

`LOWER(TickerSymbol)` returns the text in Ticker Symbol in lower case characters.

![Turkish Language Locale Rules Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Turkish Language Locale Rules Example

The Turkish language has two versions of the letter “i”: one dotted and one dotless. The locale rules for Turkish require the ability to capitalize the dotted i, and allow the dotless I to be lowercase. To correctly use the `LOWER()` function with the Turkish language locale, use the Turkish locale code `tr` in the `LOWER()` function as follows:

`LOWER(text, "tr")`

Using this locale code ensures that Salesforce doesn’t transform any dotted i in the text to a dotless I.