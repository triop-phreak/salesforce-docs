---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ac7f398ec85163ff697b71a5d073e47552213fde0d021979d7102e56ebee99b
title: POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_returns_and_exchanges_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_and_exchanges_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 744cae108807c14ff83b66e84ce6334722eb11770f16495171461f7d8d895e52
description: See how to configure returns in the Point of Sale (POS) app and be aware of limitations with certain receipt printers.
products:
  - Commerce
release: "264"
---
# POS App Flow

See how to configure returns in the Point of Sale (POS) app and be aware of limitations with certain receipt printers.

For an in-depth flow of how returns are processed on the POS app, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.").

## Known Issues & Restrictions

For configurations with an Epson FP90 Italy Fiscalization as a receipt printer, multiple refund tenders are not supported. Make sure if configuring Returns that only one tender is used as a refund tender.