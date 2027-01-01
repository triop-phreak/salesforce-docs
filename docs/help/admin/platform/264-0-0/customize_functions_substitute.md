---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8b2a91c132012dd1712b89d6d3eaccb85d5aec5543fe99b065b3ee6c2e3aba2
title: SUBSTITUTE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_substitute.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_substitute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf3f6ac19a75cb9ba6bf844ad0d99ed4cc1fe8793c7ad8e28400d1b0e69eca3a
description: Substitutes new text for old text in a text string.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# SUBSTITUTE

Substitutes new text for old text in a text string.

## Use

`SUBSTITUTE(text, old_text, new_text)` and replace text with the field or value for which you want to substitute values, old\_text with the text you want replaced, and new\_text with the text you want to replace the old\_text

.

## Tips

- Each term provided in quotes is case-sensitive.
- If the old\_text appears more than one time, each occurrence is replaced with the new\_text value provided, even when it results in duplicates.

![String Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

String Example

`SUBSTITUTE(Name, "Coupon", "Discount")` returns the name of an opportunity that contains the term “Coupon” with the opportunity name plus “Discount” wherever the term “Coupon” existed.

`SUBSTITUTE(Email, LEFT(Email, FIND("@", Email)), "www.")` finds the location of the @ sign in a person's email address to determine the length of text to replace with a “www.” as a means of deriving their website address.