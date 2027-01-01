---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5baf949b409f4eeab3449259736b6b34071a85c9f1fd53606a1205d5830ef61a
title: Configure Adyen and CMS for Point of Sale Returns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_exchanges_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_exchanges_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8d7da4cbf61851ea6a0cbce5c9fad3e44203649427e2a5dfcef4559b282fce7
description: Configure Adyen and CMS settings so store associates can process returns in the Retail Cloud POS app. To avoid multiple refunds for the same customer, set a delay of 10 minutes for unreferenced refunds in your Adyen merchant account, and allow offline credit card refunds. Also, enable returns in the Returns Policies configuration and store settings within CMS.
products:
  - Commerce
release: "264"
---
# Configure Adyen and CMS for Point of Sale Returns

Configure Adyen and CMS settings so store associates can process returns in the Retail Cloud POS app. To avoid multiple refunds for the same customer, set a delay of 10 minutes for unreferenced refunds in your Adyen merchant account, and allow offline credit card refunds. Also, enable returns in the Returns Policies configuration and store settings within CMS.

## Configure Adyen to Support Refunds

Contact your Adyen POS Support Team to set up these configurations.

1. Allow unreferenced refunds. This setting is required to perform credit card refunds in offline mode.
2. Delay Refund Capture in Adyen.
    
    Set a delay of 10 minutes for refunds that aren’t referenced in your Adyen merchant account. This lets POS cancel the refund if the return order submission fails for some reason. This can be set by contacting the Adyen support team. This setting is critical to avoid multiple refunds made for the same customer in case of return order submission failure.
3. Set the maximum offline refund amount.

## Enable Returns in CMS

You can configure returns in the Returns Policies configuration or store settings. These settings are linked, so enabling one automatically enables the other.

1. In CMS, go to **Store Management** | **Return Policy Configuration**.
2. Turn off **Block Returns (blockReturns)**.
    
    If this setting is left on, returns can’t be initiated on the POS app.
3. (Optional) In CMS, go to **Store Management** | **Store Settings** | **OMS**.
4. (Optional) Expand **Advanced**.
5. (Optional) Turn off **Block Returns (blockReturns)**.

## Configure Returns Deeplink

The returns functionality and workflow are exposed in the POS app with a deeplink. The deeplink can be launched from a layout or from the hamburger menu.

Returns and exchanges are controlled with App Config settings. See [Segment App Configs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_seg.htm&release=264.0.0&type=5 "POS offers deep customization through App Config Segmentation. This feature lets retailers tailor the POS experience based on device, personnel roles or associates, and store locations. This enhanced method simplifies configuration and provides granular control over the POS interface for different users and contexts.").

1. In CMS, go to **Store Associate** | **Returns and Exchanges**.
2. Select your desired workflow to allow returns only or allow returns and exchanges.
3. Got to **Modules** | **POS** and set the following App Config settings:
    - Return Order Search Page V2 UI (This flag has been deprecated as of April 2024)
    - Return Reasons (Ensure to set the non-deprecated reasons)
    - No items selected by default on refund screen (If you don’t want to auto-select all the items in the order for return)
    - Support Exchanges
4. Relaunch your POS app.

Now that you've set the deeplink, you'll also need to configure and enable settings in the CMS. See [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.").