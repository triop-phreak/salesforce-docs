---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6e7385c3c4bd3f4fef0572257cb523bbaab8ea8bf9aefc255c5b9d30871b72
title: March Build Summary (9.9.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_9_9_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783effd4f71517bef026a8330e5af80567d83ad5e35ba23e4e6f8f8a834be471
description: Build summary for Modern POS version 9.9.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# March Build Summary (9.9.1)

Build summary for Modern POS version 9.9.1, including what new features and changes it contains

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| Omnichannel | [Multiple Delivery Addresses and Dates per Order](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | Ability to set delivery and pickup dates at item level, where previously you only did it at the order level. Can also ship to more than one address! |
| Inventory Management | [Shipping Aggregator SPI - Carry Forward Tracking Number in Generating Label for STS and RTV Flows](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | Update to our Shipping Aggregator SPI. The tracking number is updated automatically and shown after you create a label in a Store to Store Transfer and Return to Vendor flow. |
| Analytics/Reporting | [Custom Date Filtering for Sales Attribution, Associate Log In, and Item Not on File Report](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | Ability to filter POS reports by the current day, the last seven days, current month, previous month, or custom range. |
| Receipts | [New E-Receipt Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | 24 new E-tags added to bring greater parity to print tags |
| Gift Cards | [Gift Card Deeplink for All Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | You can now add a gift card deeplink to any layout whereas you previously only had it in a cart. Check gift card balance from homescreen, hamburger menu, or any layout. |
| Core Platform | [Tab Navigation with Icons](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | Add iconography to navigation Tabs for better identification and customization unique to your brand |
| Other Feature Enhancements | [Other feature enhancements](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_9_1.htm&release=264.0.0&type=5) | Various |

## Omnichannel

## Multiple Delivery Addresses, Delivery, and Pick-Up Dates per Order

What it does: You can now add more than one delivery address and delivery date for multiple items in an order. For example, a customer can request one item to be shipped to their home and another to be sent to a friend as a gift.

How to configure:

1. In CMS, go to **Store Management > Omnichannel Fulfillment Settings**.
2. Turn on the flags for the options you want to turn on:
    - **Allow Multiple Shipments Per Order**
    - **Allow Multiple Delivery and Pickup Dates Per Order**
    - **Allow Multiple Shipping Addresses Per Order**
3. Set and save your changes.
4. Relaunch your POS app.

![The settings in Point of Sale CMS to configure for pickup dates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_delivery_pickup_date_settings.png)

Learn more: [Omnichannel: Delivery and Pickup Date Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_and_pickup_date_overview.htm&release=264.0.0&type=5 "Configure Delivery and Pickup Dates for Omnichannel in Point of Sale.")

## Inventory Management

## Carry-Forward Tracking Number in Generating Label for STS and RTV Flows

What it does: Make operations easier and less likely to make mistakes in tracking numbers with our new feature to keep the tracking number from the carrier. If you have the SPI enabled, after generating a label, the app displays a successful message along with a tracking number.

![The shipping ID for STS and RTV transfers in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_sts_tracking.png)

Learn more about configuring and printing shipping labels via SPI: [Configuring & Printing Shipping Labels via Point of Sale SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing.")

## Analytics/Reporting

## Custom Date Filtering for Sales Attribution, Item not on File, and Associate Log In Reports

What it does: You can now filter Sales Attribution, Item Not on File, and Associate Log In reports by a custom 31-day date range.

![A calendar in the POS app where you can filter various reports for a 31 day period.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_reports_filtering.png)

Learn more about our POS Reports: [Sales Attribution](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_sales_attribution_reports.htm&release=264.0.0&type=5 "Measure sales associate performance, predict commissions, and get a summary of sales and returns attributed to each associate in Point of Sale CMS."), [Item Not on File](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_product_not_found.htm&release=264.0.0&type=5 "Generate reports for products that didn't originate from a product feed import in Point of Sale and were manually added by a store associate."), and [Associate Log In](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_associate_login_report.htm&release=264.0.0&type=5 "View a store associate's ID, full name, and last login date and time. Use the report in both Point of Sale CMS and the Point of Sale (POS) app to monitor associate activity. Customize the report by date to view specific timeframes.")

## Receipts

## New E-Tags

What it does: New email tags for email templates to bring greater parity between email and print templates. You can now enhance your emails with Customer Ship Address, Loyalty Number, Product Level Notes, Store Information, and more.

List of templates with new tag capabilities:

- Transaction Print Receipt
- Share Payment Link
- Share Quote
- Share Cart
- Share Collection
- Gift Receipt

Learn more: [Configure Email Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_config_email.htm&release=264.0.0&type=5 "Email tags in Point of Sale are placeholders for email and print templates that pull specific information from data that are then shown instead of the actual placeholder.")

## Gift Cards

## Gift Card Deep Link for All Layouts

What it does: Access gift card operations from any layout or hamburger menu. Simply add the deep link to any layout you want.

Functions Supported:

- Purchase a Gift Card
- Add to a gift card
- Cash out a gift card
- Check gift card balance

Learn more: [Comprehensive List of Deep Links](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_list.htm&release=264.0.0&type=5 "Explore a detailed list of Point of Sale account deep links, each with a clear description and supported context. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations.")

## Core

## Tab Navigation with Icons

What it does: Add icons to bottom navigation for easier visual identification and custom brand experience.

How to configure:

1. Select a tab to open its **Tab Settings** toolbar on the right side of the screen.
2. If you want to add an icon, upload an image to show as the tab's icon under iOS Icon. Images are 65px by 65px.
3. Under **Name**, enter the tab's display name for the POS app.
4. Under **Visibility**, select one of the options:
    - "**Always'**: The tab is always visible.
    - **'Signed**\-in': Only signed-in users can see this tab.
    - **'Signed**\-out': Only signed-out users can see this tab.
5. Under **Behavior**, set the tab's behavior by selecting one of the options:
    - **'Layout'**: displays a selected layout.
    - '**Layout Group**': displays a selected personalized layout. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_layout_groups.htm&release=264.0.0&type=5 "Layout groups (aka Personalized Layouts) in Point of Sale enable you to tailor app experiences for different user segments, such as gender and loyalty tier, ensuring a more relevant and engaging experience for each customer. By customizing layouts, you can enhance user satisfaction and drive higher engagement and loyalty.")
    - '**Deep Link**': displays a selected deep link. However, if the deep link fails, a fallback layout displays.

![Point of Sale CMS with a customized Tab Display layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_settings_config_custom_tab_settings.png)

Learn more about customizing and configuring navigational elements: [Customizing Navigation Bars on Your POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customize_nav_bars_pos_app.htm&release=264.0.0&type=5 "Set up the navigation bar, hamburger menu, and tabs within the Point of Sale Point of Sale (POS) app. Control the tab display by selecting visibility options, such as always visible or visible to signed-in users only. Configure app settings like tab color, text color, and icon visibility to create a streamlined user experience.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Latency improvements for NetSuite: Advanced Search (Quotes and customer) | Enhanced speed of searching for quotes and customer records within the NetSuite Platform | [Learn more about NetSuite Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&release=264.0.0&type=5 "Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS.") |
| Optional Item Attributes in Product Cart Cell | Show whether inventory is available, how many units are backordered, or how many units are committed in a product cell in the cart. This helps you manage your inventory better and reduces the risk of overselling. Integrate with NetSuite. | [Learn more about NetSuite Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&release=264.0.0&type=5 "Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS.") |