---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 715bb32631300e1c232e9e6105293aa16a77995103b14af983787636d5c8e9d9
title: April Build Summary (9.10.1)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_bfs_9_10_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b10a9e5b98110ed984d0691f15fe8488141d441402fcbac95cf573ae21ea99f9
description: Build summary for Modern POS version 9.10.1, including what new features and changes it contains
products:
  - Commerce
release: "264"
---
# April Build Summary (9.10.1)

Build summary for Modern POS version 9.10.1, including what new features and changes it contains

  
| Theme | Feature | Benefit |
| --- | --- | --- |
| Core Platform | [Store Groups for Pricing](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5) | Make your pricing plan better and easier to use by setting prices at the store level, store group level (like region or outlet), or both. |
| Till and Cash Management | [Tracking Canceled Cash Transactions](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5) | Our latest transaction type tracks if a cash drawer is opened during a sale that is subsequently voided. This feature verifies all cash drawer activities are meticulously recorded, bolstering security and aiding in loss prevention. |
| Till and Cash Management | [Cash Audit](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5) | Enhance loss prevention operations with our new deep link. Conduct comprehensive audits at any time for the amount of cash in a till, with results directly recorded in the Electronic Journal. |
| Promotions | [Single Use Promo Code Lookup](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5) | Easily troubleshoot issues with Single Use Promo codes, such as verifying whether a coupon has been redeemed in a single lookup. |
| Other Feature Enhancements | [Various](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_bfs_9_10_1.htm&release=264.0.0&type=5) | Various |

Core Platform

## Store Groups for Pricing

What it does: Store Groups permit merchants to define groups of stores that share prices for products. It requires a dedicated pricing feed to be sent to store groups. Store-level pricing (set through Store Inventory) supersedes these prices and any prices not set at the store or store group level defaults to the sale or list price.

How to configure: The instructions provided are high-level. For complete configuration details, refer to the corresponding Help article.

1. Define your Store Group IDs (via manual input in CMS or store feed).
2. Verify you have a column dedicated to Store Group in your Store Feed.
3. Map your **Store Group Source Field** to "**store\_group\_id**" **Target Field** in **Field Mappings** as your foundation for Store Groups.
4. Upload your feed manually or via scheduled import (delta and full are available).
5. Select the product pricing strategy you want to apply - **Store Level**, **Store Group Level**, or both.

Learn More: [Configure Store Group Pricing](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_store_group_pricing.htm&release=264.0.0&type=5 "Define groups of stores in Point of Sale CMS that share product prices.")

## Till and Cash Management

## Tracking Canceled Cash Transactions

What it does: Our latest transaction type tracks if a cash drawer is opened during a sale that is subsequently voided. This feature verifies all cash drawer activities are meticulously recorded, bolstering security and aiding in loss prevention.

Learn More: [Auditing Tills and Managing Cancelled Cash Transactions](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_till_mgmt.htm&release=264.0.0&type=5 "Check cash amounts in register tills for changes within a day and do audits, avoiding the need for end-of-day till reconciliation.")

## Cash Audit

What it does: Enhance loss prevention operations with our new deep link. Conduct comprehensive audits at any time for the amount of cash in a till, with results directly recorded in the Electronic Journal.

![The Cash Audit Variance window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_cash_variance.png)

How to configure: Approval policies, reason codes, and a deep link are required to turn on this feature.

Approval Policy

1. In CMS, go to **Store Management > Associates > Approval Policies Configuration**.
2. Select **Create**.
3. Turn on **Approval Required**.
4. Under **Policy Feature**, select "**Cash Audit**".
5. Under **Approving Roles**, select roles that can approve the policy.

![The Associate Approval Policy setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_associate_approval.png)

Reason Code

1. In CMS, go to **Store Management > Reason Codes**.
2. Select **Cash Register Variance Reasons**.
3. Create reason codes by referring to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.").![The Reason Codes settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_reason_codes.png)

Deep Link

1. Edit a layout or a hamburger menu.
2. Access the deep link picker.
3. Go to **Cash Register > Current Cash Drawer > Cash audit of till**.
4. Save your changes.![The Cash Audit of a Till setting in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_cash_drawer_deep_links.png)

Learn More: [Auditing Tills and Managing Cancelled Cash Transactions](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_till_mgmt.htm&release=264.0.0&type=5 "Check cash amounts in register tills for changes within a day and do audits, avoiding the need for end-of-day till reconciliation.")

Promotions

## Single-Use Promo Codes (SUPCs) Lookup

What it does: Easily troubleshoot issues with single-use promotion codes, such as verifying whether a coupon has been redeemed in a single lookup.

How to access: **Store Management > Reporting and Analytics > Promotion Code Lookup**

![The Promotion Code Lookup settings in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_releases_bfs_promo_codes.png)

Learn More: [Single-Use Promotion Code (SUPC) Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_supc_report.htm&release=264.0.0&type=5 "Troubleshoot issues and view information on promotion codes, such as status, ID, and redemption status in Point of Sale.")

## Other Feature Enhancements

  
| Title | Description | Help Center Link |
| --- | --- | --- |
| Ability to determine whether to use Wi-Fi IP or ethernet IP for Adyen ethernet connections | For app builds 9.10.1 or greater, the POS app allows users to select either Wi-Fi IP or Ethernet IP for Adyen Ethernet connections. | [Learn More about Adyen Set Up](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_connect_ayden_and_pos.htm&release=264.0.0&type=5 "Set up Adyen terminals to connect to the Modern POS and process payments. Connect your Adyen terminal to Wi-Fi, board the device, and then pair it with the POS app.") |
| Deprecate ReturnsOrderLookupV2 mobile configuration flag | Return Order Search Page V2 UI flag has been deprecated | [Learn more about Returns & Exchanges](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_overview.htm&release=264.0.0&type=5 "Shoppers can return and exchange products in the POS app. Exchanges are defined by any return transaction that also includes a sale.") |
| GiveX - Ability to Purchase a Gift Card with a Gift Card | Extended functionality for purchasing a gift card with another gift card tender if you are directly integrated with GiveX | [Learn more about Gift Cards](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5 "Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting.") |