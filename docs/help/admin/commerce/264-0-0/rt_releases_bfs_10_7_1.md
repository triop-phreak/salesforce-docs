---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53324721ddf0817cb636e8b014ada24719ed94e01410080f368ba419d4dd3471
title: February Build Summary (10.7.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_10_7_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74911b10b71d8987ef653796a19343b7d79d577061b83370dcbe38cc1861ac20
description: Build summary for Modern POS version 10.7.1, including what new features and changes it contains.
products:
  - Commerce
release: "264"
---
# February Build Summary (10.7.1)

Build summary for Modern POS version 10.7.1, including what new features and changes it contains.

 
| Feature | Benefit |
| --- | --- |
| **Analytics/Reporting** |   |
| [Omit Nonmerchandise SKUs from Sales Reports](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | Use the improved product class setting to exclude items like gift cards, warranties, and donations to maintain accurate sales-related metrics in reports. |
| [Export Register Vitals via Webhook](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | You can now export your register's important data. This helps you find and fix any problems quickly to keep the system stable and reliable. |
| **Integrations** |   |
| [Apply Rewards with Synchrony Credit Cards Purchases](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | You can now look up available rewards and apply them during checkout for greater payment flexibility. |
| **Inventory Management** |   |
| [Validate Cart via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | Allows the POS app to send a cart to a merchant's external system for validation before order placement. The SPI also reserves inventory, making sure that items are held for the customer until the order is confirmed. |
| [Delivery Group Enhancements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | SPI has been enhanced to support new delivery date functionality, allowing you to decide which products support a delivery date picker and which won't. |
| [Simplify CMS Inventory Reporting with Enhanced Filtering and Direct Email Delivery](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | Download the Inventory Overview report straight to your inbox for easy access and improved inventory management. |
| [Streamline Inventory Management with Enhanced Filtering on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | Filter inventory by product keywords (title, description, ID, or variant), with results limited to 2,000 items. Additional filters by inventory bucket and condition (operation and value) permit grouping by product ID or variant group ID. |
| [Other](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_10_7_1.htm&release=264.0.0&type=5) | Various |

## Analytics/Reporting

## Omit Nonmerchandise SKUs from Sales Reports

What it does: The improved product class setting allows you to exclude items like gift cards, warranties, and donations from sales and refund metrics in all sale reports. This establishes more accurate sales data and can help avoid inflating sales figures with nonrevenue items.

How to configure in CMS:

1. Go to **Products > Product Class**.
2. Create or edit an existing Product Class.
3. Turn on **Exclude** from **Sales Reports**.

![The Exclude from Sales Report toggle in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_exclude_non_sku.png)

Learn more: [Set Up Non-Merchandise SKUs](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_non_merchandise_sku.htm&release=264.0.0&type=5 "POS enables you to configure non-merchandise SKUs, such as postage stamps and gift certificates, to meet your business needs. You can also configure the checkout rules that apply to these items. Control if these items are discountable or taxable, and set other rules.")

## Export Register Vitals via Webhook

What it does: Vitals data can be exported through webhooks. After being received by Salesforce's backend, events are posted to the merchant-specified API endpoint. The JSON payload includes a snapshot of vitals (all captured metrics) and register metadata, such as the capture date/time, for the specific register on the current schedule for publishing vitals to Point of Sale.

How to configure in CMS:

1. In CMS, go to **Store Management > Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**Webhook**".
4. Under **Endpoint Name**, select "**POS\_Vitals**".
5. Configure the rest of the fields.
6. Save your changes.

![Configure the Webhook POS\_Vitals in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_pos_vitals_webhook.png)

Learn more: [POS App Register & Hardware Vitals](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_register_hardware_vitals.htm&release=264.0.0&type=5 "Monitor the status of individual registers, store connections, and offline readiness using the Point of Sale (POS) Vitals feature.")

## Integrations

## Apply Rewards with Synchrony Credit Cards Purchases

What it does: You can now look up available rewards for a customer and apply them during checkout for greater payment flexibility.

How to configure in CMS:

1. In CMS, go to **Custom Connectors**.
2. Select **Create**.
3. Under **Connector Type,** select "**SPI**".
4. Under **Endpoint Name**, select "**REWARD\_LOOKUP**".
5. Configure the rest of the required fields by referring to Salesforce’s API/SPI Spec.

![A form displaying custom connection configuration details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_synchrony_config_reward_lookup.png)

Learn more: [Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.")

## Inventory Management

## Validate Cart via SPI

What it does: This enhancement allows the POS app to send a cart to a merchant's external system for validation before the order is placed. Additionally, the SPI reserves inventory during this process, guaranteeing that items are held for the customer until the order is confirmed. This feature helps reduce the risk of selling too many items and makes customers happier by checking if items are available after the order is finished.

![A cart validation error with correlation ID in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cart_error_pos.jpg)

How to configure in CMS:

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**CART\_VALIDATION**."
5. Under **API Endpoint**, provide the external endpoint.
6. Under **Integration Type**, select "**HTTP\_POST**."
7. Under **JSON Headers**, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

![Example of settings for the SPI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_validate_cart_spi_settings.png)

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_pos\_orders\_process\_validate\_cart\_spi.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_validate_cart_spi.htm&language=en_US)

## Delivery Group Enhancements

What it does: SPI now supports a delivery date picker, allowing you to select which products offer this option. This can help control customer expectations by giving them personalized delivery dates based on product availability. It also checks to make sure only eligible products have this option.

How to configure in CMS:

![The Delivery Date selection option available in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omnichannel_delivery_date_inventory.png)

1. In CMS, go to **Integrations > Custom Connectors**.
2. Select **Create** in the upper right.
3. Under **Connector Type**, select "**SPI**".
4. Under **Endpoint Name**, select "**DELIVERY\_GROUP**."
5. Under **API Endpoint**, provide the external endpoint to retrieve delivery groups.
6. Under **Integration Type**, select "**HTTP\_POST**."
7. Under JSON Headers, provide headers to be passed.
8. Configure the rest of the fields as needed.
9. Save your changes.

Learn more: [https://help.salesforce.com/s/articleView?id=commerce.rt\_cms\_modules\_omnichannel\_delivery\_groups.htm&language=en\_US](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_groups.htm&language=en_US)

## Simplify CMS Inventory Reporting with Enhanced Filtering and Direct Email Delivery

What it does: You can now filter inventory overviews in CMS by product keywords, including title, description, ID, or variant. You can only find results for 2,000 items. Additional filters by inventory bucket and condition (operation and value) turn on grouping by product ID or variant group ID, offering more precise results. The added benefit of downloading the report directly to your inbox provides easy access and enhances inventory management efficiency.

How to configure in CMS:

1. Go to **Inventory > Inventory Overview and Bucket Adjustment**.
2. Configure the filters.
3. Select **Search**.
4. To download the report, select **Download** beneath the search filters. After the report is ready, you receive an email that is used to log into CMS with a download link, which expires after seven days.

![Enhanced Inventory Filtering options in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_inventory_enhanced_filtering.png)

Learn more: [Inventory Overview and Bucket Adjustment Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_inventory_overview.htm&release=264.0.0&type=5 "Use the Point of Sale Inventory Overview report to check product counts across locations and identify inventory.")

## Streamline Inventory Management with Enhanced Filtering on the POS App

What it does: You can now filter the inventory overview report on the app by product keywords, including title, description, ID, or variant. You can only find results for 2,000 items. Additional filters by inventory bucket and condition (operation and value) turn on grouping by product ID or variant group ID, offering more precise results.

How to configure in CMS:

1. To set a deep link to access the report on the POS app, edit a layout, hamburger menu, or a tab.
2. Using the deep link picker, go to **Store Associate > Inventory Management**.
3. Select **Inventory Overview**.

![The Inventory Overview Report Filter in the POS app with a build later than 10.7.1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_report_filter.png)

Learn more: [View Product Inventory in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Support Product Add-ons with PunchOut Webviews | You can now link add-on products directly to the cart from a web view for a smoother shopping experience. | [Supporting PunchOut Webpages on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_punchout_webpages.htm&release=264.0.0&type=5 "Integrate web-based workflows, like adding custom products, directly into store transactions using the Point of Sale (POS) app. Launch preconfigured web pages from the POS app to securely pass data and trigger actions via URL parameters. The POS app receives a message upon completion, which streamlines tasks such as customer login and cart navigation, enhancing the in-store shopping experience.") |
| Increase Credit Card Refund Flexibility with Customizable Processing Policies | Select your preferred refund processor based on the order type (online, in-store, mixed cart, or web orders) and order controller for credit card transactions. You can also decide if unreferenced refunds are supported. | [Configure Point of Sale Refund Processing Policies for Credit Cards](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_refund_processing_policies_for_credit_cards.htm&release=264.0.0&type=5 "Configure your preferred refund processor for credit card orders by order type. You can also support unreferenced refunds in the POS app.") |
| Prevented Multiple Unreferenced Refunds with Improved Refund Process | Multiple app-initiated refunds for a single order will be blocked. This includes multiple credit card unreferenced refunds or a combination of unreferenced credit card and gift card refunds. | [Refund Validation Limitations in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_validate_refunds_limitations.htm&release=264.0.0&type=5 "Review these limitations for validating refunded amounts via Adyen Refund Webhooks in Point of Sale.") |
| Duplicated Till Reconciliations Due to Network Issues | Improved till management prevents duplicate reconciliations caused by timeouts or network issues. | [Managing Tills in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_till_mgmt.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to manage tills in-store and reconcile all tills at the same time.") |