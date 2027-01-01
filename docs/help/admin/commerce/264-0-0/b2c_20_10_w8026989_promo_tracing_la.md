---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87328efb641e98aed1012731c0cba5f44bc4c578e184bf9f9409eaaa4c9dc110
title: Test Promotions Using the Promotions Tracing Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_10_w8026989_promo_tracing_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_10_w8026989_promo_tracing_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66433a975430516836fe86c7052ebc2c827c0ccfda3750e29dd33de2e5e12edb
description: See which promotions are applied to a cart and which don’t apply and why. You can get the promotions tracing tool from the Storefront Toolkit. Promotions tracing is available only in non-production environments and only in the cart.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test Promotions Using the Promotions Tracing Tool

See which promotions are applied to a cart and which don’t apply and why. You can get the promotions tracing tool from the Storefront Toolkit. Promotions tracing is available only in non-production environments and only in the cart.

How: To enable promotions tracing, click the Preview Settings Tool icon in the Storefront Toolkit. ![Storefront Toolkit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/20_10/b2c_storefront_toolkit_preview_icon.jpg). Select **Enable Promotion Tracing** and enter a Promotion Trace ID. The Promotion Trace ID lets you track promotion log messages in the Request Log. Click **Preview**. Log messages are saved to the Request Log. Messages indicate the promotions that were applied to the cart and the promotions that were evaluated but not applied. ![Site Preview Settings with Promotion Trace ID highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/20_10/b2c_storefront_toolkit_promo_tracing_enable.png)

#### See Also

- [Test Promotions Using the Promotions Tracing](https://documentation.b2c.commercecloud.salesforce.com/DOC3/topic/com.demandware.dochelp/content/b2c_commerce/topics/storefront_toolkit/b2c_sftk_test_promotions.html)