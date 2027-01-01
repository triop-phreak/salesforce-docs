---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ef16335654afc7ed0563c63d1f91be808348d998019f8d9d71e1239cf23ab7
title: Store Price Support Offline Feed POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_store_price_support_offline_feed_pos_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_offline_feed_pos_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d504de49b6b37f5ce2b3282b0157b1546cf594bf477a0c95e8cce24ccb7c74
description: Test your configuration and setup changes by relaunching your Point of Sale (POS) app, then refresh the app's product feed by manually downloading it.
products:
  - Commerce
release: "264"
---
# Store Price Support Offline Feed POS App Flow

Test your configuration and setup changes by relaunching your Point of Sale (POS) app, then refresh the app's product feed by manually downloading it.

After completing the steps in [Configuration & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_configuration_and_setup.htm&release=264.0.0&type=5 "Configure offline mode in CMS so that your Point of Sale (POS) app reflects accurate store prices."), you can test out your changes by relaunching your POS app. You'll also need to refresh the app's product feed by manually downloading it. In your app, tap the "Offline Logs" deep link and tap **Download All**.

![Manually Download the App Product Feed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_application_flow_download_all.png)

After all have been downloaded, switch to Offline Mode and add a product to the cart. The store prices are reflected in the cart and during the checkout process.

![Product Cart at Checkout in Offline Mode in the POS App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_offline_feed_checkout_cart.png)