---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ee17fd4836bb8519ca4ddf3caa2ea9078aac9f0f6f2574da042bd64d49f2252
title: Require Customer Information for Returns in the POS app
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_settings_require_info_cust_returns.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_require_info_cust_returns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66e7adb566eac1e6359a546639821eabff9e27a5d8afe094e5062754594b639
description: Collect customer information for all return types in the POS app and increase clienteling opportunities. Store associates can search for existing customer profiles and automatically prefill the return form with the customer’s information. If no profile is found, the store associate can create one for the customer. Additionally, if the original sales order included customer details, those fields also prefill the return form.
products:
  - Commerce
release: "264"
---
# Require Customer Information for Returns in the POS app

Collect customer information for all return types in the POS app and increase clienteling opportunities. Store associates can search for existing customer profiles and automatically prefill the return form with the customer’s information. If no profile is found, the store associate can create one for the customer. Additionally, if the original sales order included customer details, those fields also prefill the return form.

This feature is available for app builds 11.1.1 or later on iPads and iPhones. This feature is not supported in offline mode.

1. In CMS, go to **Store Management > Store Settings > Clienteling**.
2. To edit the **Customer Information Capture Configuration (customerInfoConfig)** setting, click the pencil icon.
3. For the **Return Transaction Type**, select a layout.
4. Turn on the **Customer Profile Required for All Returns** setting (1).
5. Set and save your changes.![Turn on the Customer Profile Required for All Returns setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_customer_profile_all_returns.png)