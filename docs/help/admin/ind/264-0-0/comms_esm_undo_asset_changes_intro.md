---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476d8f1215dd868e2ba98a823ea0b863fe7c713e7cdc9995368b26e216266511
title: Reversing Asset Changes During MACD Operations in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_undo_asset_changes_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_undo_asset_changes_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 497fb606a0fcae5a6b47fedfc9dc680f6ec29c2c7be87ff9ca118ead3b62643c
description: When you modify products by using MACD operations in the Enterprise Sales Management working cart, you can reverse manual changes made to product line items during the current editing session.
products:
  - Communications
release: "264"
---
# Reversing Asset Changes During MACD Operations in Enterprise Sales Management (Managed Package)

When you modify products by using MACD operations in the Enterprise Sales Management working cart, you can reverse manual changes made to product line items during the current editing session.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Use the Undo option to reverse manual modifications such as attribute value changes, price overrides, price adjustments, or promotion applications or removals made directly to the line item in the cart. It restores the line item to its state immediately before that specific change was made. You can also use Undo on a root product to reverse changes across an entire bundle, including its child items.

Similarly, if you manually disconnect a line item in the working cart, an Undo option appears, and with this option, you can initiate the reconnection process to restore its original state. On the Summary tab, a Reconnect option is available for manually disconnected items.

- **[Undo Configuration or Price Changes in the Working Cart (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_undo_config_price_changes.htm&release=264.0.0&type=5)**  
    Reverse manual configuration or pricing changes made within the working cart.
- **[Reconnect Items in the Working Cart (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_reconnect_working_cart.htm&release=264.0.0&type=5)**  
    Reconnect a manually disconnected line item by using the Undo option directly within the working cart.
- **[Reconnect Items on the Summary Tab (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_esm_reconnect_summary_tab.htm&release=264.0.0&type=5)**  
    Reconnect a manually disconnected line item by using the Actions menu on the quote Summary tab.