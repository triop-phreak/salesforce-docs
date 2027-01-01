---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cdab0835aa98b6c1ce72544b28f6b1ead0c95caf84dc8206ac1410127a6aa35
title: Store Price Support Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_store_price_support_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_price_support_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f8b2eedf584c35c9f459445e76a560c20ae05c008bebbc5f6bac9288c321a63
description: Configure offline mode in CMS so that your Point of Sale (POS) app reflects accurate store prices.
products:
  - Commerce
release: "264"
---
# Store Price Support Configuration and Setup

Configure offline mode in CMS so that your Point of Sale (POS) app reflects accurate store prices.

## Offline Configuration

First, you'll need to configure Offline Mode:

1. In CMS, go to **Store Management \\> Offline Configuration**.
2. Turn on the following flags:
    1. **Enable offline mode**
    2. **Enable Store Pricing in Offline Product Feeds**
3. Save your changes.

## Field Mappings

Next, you'll need to configure your field mappings:

1. In CMS, go to **Feeds \\> Field Mappings \\> Store Inventory**.
2. Make sure the field mappings are setup as in the screenshot.![Field Mappings for Store Inventory](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_feeds_field_mapping.png)
3. Save your changes.

## Store Inventory Delta

Next, you'll need to upload a Store Inventory Delta file:

1. In CMS, go to **Feeds \\> Manual Upload \\> Stores**.
2. Go to **Store Inventory Delta** and select **Upload**.
    
    Select your file to upload.
    
    Under **File Type**, select the type of your file (for example Tab separated)
    
    Check **Has Actual Inventory Count**
3. Save your changes.

## Product (Full)

Next, you'll need to upload a Full Product file:

1. In CMS, go to **Feeds \\> Manual Upload \\> Products**.
2. Go to **Product (Full)** and select **Upload**.
    
    Select your file to upload.
    
    Under **File Type**, select the type of your file (for example Tab separated)
    
    Under **Currency Code**, select the type of currency (for example USD).
3. Save your changes.

## Offline Logs Deep Link

Finally, you'll need to set the "Offline Logs" deep link in your app. The deep link will refresh in the app's product feed, resulting in accurate store prices offline.

1. In your hamburger menu or layout, go to the deep link picker.
2. Go to **Store Associates \\> Offline Logs**.
3. Set the deep link.

After completing the steps in Product (Full), Retal Clould CMS Backend is expected to generate a new product feed containing the store price.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note To avoid overriding the above-generated feed, turn off any scheduled feed uploads.

## Test Products

The table is an example of the store prices that'll be reflected in the POS app. This information is taken from the example files.

    
| Product ID | List Price | Sales Price | Store Price (Store 1) | Store Price (Store 2) |
| --- | --- | --- | --- | --- |
| 3661601555749 | 140 | 125 | 120 | 109 |
| 3661601556517 | 116 | 115 | 200 | 189 |
| 3661601573712 | 476 | 75 | 50 | 39 |