---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b48ff66be113aa732ea0815f6f6fff82f82ab7a0d1abcaec916a5d15bd6af4b5
title: Set Up Special Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_custom_special_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_special_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a41d0f9caff5b8c40ef20f732b41d2f6c0c8b67b6c880605b311efaec7ebb9cb
description: The POS app can support special fees that are levied only in certain stores based on the location of the store. These fees can include public improvement or franchise fees,
products:
  - Commerce
release: "264"
---
# Set Up Special Fees

The POS app can support special fees that are levied only in certain stores based on the location of the store. These fees can include public improvement or franchise fees,

- Modern POS App Build: 6.5.1 or later
- Platform Support: iPad and iPhone
- Offline Support: Offline is supported for OneSource only

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This feature is not available for the native tax engine.

## Configure Mobile Config Settings

1. In CMS, go to **Apps** | **All** | **{your app config}**.
2. Hover over the app config and click **EDIT**.
3. Go to the Modules tab and open **Cart**.
4. Under Tax, enable Show Multiple Tax Breakdown.

## Upload the Tax Feed

A special tax feed is mandatory for this feature to support Special Fees by OneSource and to support the feature in Offline mode.

- Create a tax feed file by following the spec provided in [Tax Rates Feed & Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_tax_rates.htm&release=264.0.0&type=5 "Point of Sale has the capability of calculating taxes via its tax engine. This tax engine relies on a tax feed that provides information about various taxes and rates that are applicable to products in different locations. If required, the tax engine can also compute the value-added tax (VAT) components out of a product price that already has VAT built into it for print and reporting purposes."). Look at `chargeType` and `nonRefundable` feed fields in the article to support Special Fees feature.
- Run the tax feed file either manually in CMS or it should be scheduled to upload from an SFTP server (see [Run Feeds Manually](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_manual_run.htm&release=264.0.0&type=5 "Sometimes you need to run a data feed right away. You can manually run data feeds in Point of Sale to update your data immediately, rather than waiting for the next scheduled run. Implement these steps when you need the most current data.") and [Schedule Feed Runs in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.")).

## POS Behavior

The Special Fees feature allows the POS to account for any special fees that are levied on a purchase other than the taxes. The fees are displayed along with taxes and discounted in the cart summary section as well as in the printed receipts.

![A cart in the POS app shows the breakdown of taxes and special fees on a purchase.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_special_fees_pos.png)