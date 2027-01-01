---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ba66f2bd8c77191de77b0c6b125a9fed019249acc8721f510c89838033dbc5
title: Configure Inventory Adjustment Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_configure_inventory_adjustment_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_configure_inventory_adjustment_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b41f09a862d256e9dfff8d084f3cb11bc05da24421390e96ee526859f03fd9
description: Set up Point of Sale (POS) CMS to access Inventory Adjustment on the POS app.
products:
  - Commerce
release: "264"
---
# Configure Inventory Adjustment Settings

Set up Point of Sale (POS) CMS to access Inventory Adjustment on the POS app.

## Access Inventory Adjustment

To access Inventory Adjustment on the POS app, configure a deep link.

1. Create a new layout or hamburger menu or use an existing one.
2. Access the deep link picker.
3. Go to **Store Associate > Inventory Management**.
4. Select **Create Inventory Adjustments**.
5. Set and save your changes.

## Reason Codes

[Reason Codes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.") are required if performing an inventory adjustment on the POS app. For corporate transfer cancellations and inventory mismatches.

1. In CMS, go to **Store Management > Reason Codes**.
2. Select I**nventory Adjustment** and configure reason codes.
3. Save your changes.

## Serialized Item Handling

If you have serialized products, turn on **Enable Serialized Inventory** to track and manage these items. Any action or transaction, including receiving, will require scanning or entering the product's serial number.

1. In CMS, go to **Store Management > Store Settings > OMS**.
2. Expand **Advanced**.
3. Enable **Enable Serialized Inventory**.
4. Save your changes.