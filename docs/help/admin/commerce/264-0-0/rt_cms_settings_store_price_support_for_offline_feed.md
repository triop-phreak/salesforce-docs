---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df4761f2cb7d5f190f6d1b7c51c9724efb6d356f8e657c096513c9f7880fec1
title: Store Price Support for Offline Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_store_price_support_for_offline_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_for_offline_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb022febd7c9d75dc64cceee81383146b2e5397f485500cd8ae57838c17652f
description: The Modern POS app now supports store prices in Offline Mode.
products:
  - Commerce
release: "264"
---
# Store Price Support for Offline Feed

The Modern POS app now supports store prices in Offline Mode.

Unlike Online Mode, where the server sends the store price, Offline Mode doesn’t support store prices in the POS app. This is because they can’t be included in the Product feed. This resulted in the inability to determine the actual purchase price.

As part of the 8.10.1 app build, Point of Sale now supports store prices during Offline Mode. This article will list the steps required to turn on the feature, resulting in the POS app accurately showing store prices even in Offline Mode.

## Prerequisites

- Modern POS App Build: 8.10.1
- Platform Support: iPhone & iPad
- Offline Support: Yes
- Technical Prerequisites: Store Inventory Delta and Product (Full) feed files

- **[Store Price Support Configuration and Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_configuration_and_setup.htm&release=264.0.0&type=5)**  
    Configure offline mode in CMS so that your Point of Sale (POS) app reflects accurate store prices.
- **[Store Price Support Offline Feed POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_offline_feed_pos_app_flow.htm&release=264.0.0&type=5)**  
    Test your configuration and setup changes by relaunching your Point of Sale (POS) app, then refresh the app's product feed by manually downloading it.