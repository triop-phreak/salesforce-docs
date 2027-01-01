---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81ee45ed1aaa00e8712311a3fd4802e8a8296bf90e5e76c07f91c7b2919d3773
title: Check Numeral System Settings for Locales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7405189_locale_numerals_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7405189_locale_numerals_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b07cc820319e961167ffb41032332c514751cbef50a94bf02faa2954b45f8cab
description: Locales now correctly display numbers as defined in Business Manager in the locale's Numeral System setting. Previously, in some cases, the locale used the locale's default Numeral System even though a different Numeral System was configured in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Check Numeral System Settings for Locales

Locales now correctly display numbers as defined in Business Manager in the locale's Numeral System setting. Previously, in some cases, the locale used the locale's default Numeral System even though a different Numeral System was configured in Business Manager.

Why: It's possible that some locales that you want to use their default Numeral Systems were configured in Business Manager to use a different Numeral System. Before this fix, this mismatch wasn't a problem because the locales used their default Numeral System anyway. But now locales use the Numeral System configured in Business Manager, which isn’t the one you want.

How: Check your locales to make sure that the Numeral System configured in Business Manager is the one you want to use to display numbers. Go to **Administration** | **Global Preferences** | **Locales**. Click the locale name, and check the **Numeral System** setting under the **General** tab.