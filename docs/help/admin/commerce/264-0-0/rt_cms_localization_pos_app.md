---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dd89e58989819aa8c16605fc1a525ac0d99fd1b83d0d4ecfcb61edf171fbab3
title: Languages Localization on the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_localization_pos_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_localization_pos_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eb8c0e772682960949e687b4b1d1bd30b2f945b99823cfda696dac0d7cc0454
description: Set up language localization deep links in the POS app through CMS configurations.
products:
  - Commerce
release: "264"
---
# Languages Localization on the POS App

Set up language localization deep links in the POS app through CMS configurations.

Different languages can also be set in the POS app. This is a two-step process involving initial configurations via Point of Sale CMS and then the app. In Point of Sale CMS, the deep link has to be set to change the language in the app.

1. Go to **CMS > Apps > All > your app config > Edit**.
2. Select **Edit Layout**.
3. Select where you want to assign a deep link to it. For example in a cell, in the hamburger menu, and so on.
4. In the right toolbar, select **Deep link**.
5. Do a search for "Language Picker".
6. Select **Language Picker** and select **SET**.
7. Select **PUBLISH NOW** or **Schedule**.