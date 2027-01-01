---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27eb02c1988e04c06a88d4d0e59ba5afc200e93bb13228d4000aeff7cc8f757f
title: Set the Order Allowlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_order_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_order_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cc862698340d9ab3f6315df31b57ee177fa688e32026a6912a0fd4e75cb7653
description: To improve the security and manageability of order access within your B2C Commerce storefront, Salesforce recommends turning on the Allow List option in the Limit Storefront Order Access setting. This feature is useful if you haven’t yet implemented any restrictions on Storefront Order Access. After you turn on this feature, specify which controllers are permitted to access order information and execute order-related functions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Order Allowlist

To improve the security and manageability of order access within your B2C Commerce storefront, Salesforce recommends turning on the Allow List option in the Limit Storefront Order Access setting. This feature is useful if you haven’t yet implemented any restrictions on Storefront Order Access. After you turn on this feature, specify which controllers are permitted to access order information and execute order-related functions.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note With the Allow List setting, B2C Commerce blocks fully implemented controllers that aren't on the allowlist from accessing storefront orders.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Order Preferences** | **Order Access Settings**.
2. From the **Limit Storefront Order Access** dropdown menu, select **Allow List**.
    
    To record violations without blocking access, select **Allow List (log only)** instead.
3. In the text field, enter a comma-separated list of the storefront controllers that you want to have access. Only the controllers specified in this allowlist and any secure source can access customer orders.
    
    The read-only **Order Access Violations** list shows the controllers and hooks that were recorded. Use it to build your allowlist.
    
    Enter controllers and hooks as a comma-separated list. Use these formats:
    
    - To add a controller, enter its name. For example: `product-show`, `cart-show`
    - To add all controllers under a controller base name, enter the base name. For example: `product`
    - To add a hook, enter the name of the hook. For example: `dw.order.requiredHook`
    
    The allowlist doesn't support wildcards or pipelines.
4. Click **Apply**.

#### See Also

- [Limit Storefront Order Access](https://help.salesforce.com/s/articleView?id=cc.b2c_limit_storefront_order_access_settings.htm&release=264.0.0&type=5 "Unauthorized access to B2C Commerce storefront orders happens when someone accesses an order through a storefront session by using a different customer ID than the one that created it. This mismatch exposes the order's details to unauthorized users.")