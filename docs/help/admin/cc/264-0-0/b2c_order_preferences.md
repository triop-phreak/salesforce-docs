---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a3904bc783313a1454eb5dd84d8643c3262b68a4f86e96b21ac5a4285950552
title: Order Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_order_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ad7515884ba97d648a2b41773af1720ecf1d0a2af9785de8e02e7a7cd7e0762
description: Select how Salesforce B2C Commerce processes orders.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Preferences for B2C Commerce

Select how Salesforce B2C Commerce processes orders.

You can import and export some order preferences.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Order Preferences**.

Order Export

1. Configure order export settings.
    
    These settings don’t apply to a Salesforce Order Management or legacy Order Management integration.
    
    1. Enter the number of minutes to wait before an order is eligible for export.
        
        The default is 30 minutes.
    2. To delay exporting an order after it opens for editing, enter the delay in minutes.
        
        The default is 30 minutes.
    3. Enter the version of the XML schema (`order.xsd`) to use for order export.
        
        Select the most recent version of B2C Commerce or remain on a specific version, if necessary.

Order Data and Retention

1. Turn on `Order IP Logging` to store customer IP addresses during order creation.
    
    First determine if you’re legally required to inform the customer about storing this type of information.
2. Configure order data settings.
    1. Enter the number of days B2C Commerce stores orders (`Order Retention`).
        
        B2C Commerce automatically removes orders older than the specified number of days. To retain orders, leave this setting blank.
    2. Enter the number of days B2C Commerce stores failed orders (`Failed Order Retention`).
        
        B2C Commerce automatically removes failed orders older than the specified number of days. To retain failed orders (unless the `Order Retention` preference is set), leave this setting blank.
    3. Select the `Order Retention Date Field`, **Last Modified** or **Order Date**.
        
        This date determines an order’s age for `Order Retention` and `Failed Order Retention`.
    4. Select whether to preserve orders that haven’t been exported (**Retain Non-Exported Orders**).
        
        If set to Yes, B2C Commerce purges an order in status NEW, OPEN, or COMPLETED only if the order export status is EXPORTED when the purge job runs. B2C Commerce purges orders in status CREATED, FAILED, CANCELLED, or REPLACED regardless of the export status. This setting is relevant only if `Order Retention` is set.
3. Enter the number of days from 1 through 365, after which B2C Commerce masks order payment information (`Payment Information Retention`).
    
    B2C Commerce automatically masks order payment instruments older than the specified number of days. Masking these instruments makes the original credit card and bank account numbers unrecoverable. This masking is permanent. You can't undo it if you change the number of days later.
4. Enter the number of minutes after which B2C Commerce can automatically fail an order that hasn't been placed (`Auto-Fail Orders`).
    
    Leave this blank to never fail orders automatically.

Order Access and Customer Numbers

1. Specify whether to limit access to orders from the storefront.
2. Specify whether to validate storefront order searches against the session customer. Set to Yes unless you have a specific reason to turn off this validation.
    
    Yes or No
3. Specify whether B2C Commerce generates customer numbers for orders placed by unregistered customers.
    
    If set to Yes, B2C Commerce generates a customer number for every order that an unregistered shopper places. This applies however the order is created: through the Script API, Open Commerce API (OCAPI), or pipelets (CreateOrder or CreateOrder2). If set to No, and if the Script API or OCAPI creates the order, a customer number isn’t generated. When pipelets create the order (CreateOrder or CreateOrder2), the corresponding pipelet configuration parameter specifies whether a customer number generates for guest orders.

Calculations, Order Management, and Inventory

1. Configure order calculation rounding.
    
    For **Tax Rounding Level**, select **Group**, **Item**, or **Unit**. This setting applies for net and gross sites, and the B2C Commerce Script API and OCAPI.
    
    For **Tax Rounding Mode**, select **Half Up**, **Half Down**, **Up**, or **Down**.
    
    Also turn on the promotion site preference.
2. Specify whether to manage this site’s orders in Order Management. Configure and enable the Order Management integration.
    
    This setting applies to both Salesforce Order Management and the legacy Order Management product.
3. Specify how B2C Commerce handles inventory and coupon redemptions. If inventory can’t be reserved or coupons can’t be redeemed, B2C Commerce writes the corresponding order history entries.
    1. Specify whether to turn failed orders into valid orders, even if no inventory is available for a reservation, known as overselling.
    2. Specify whether to turn canceled orders into valid orders, even if no inventory is available for a reservation, known as overselling.
    3. Specify whether to turn failed orders into valid orders, even if not all coupons can be redeemed. As a result, customers can use coupons more often than configured.
    4. Specify whether to turn canceled orders into valid orders, even if not all coupons can be redeemed. As a result, customers can use coupons more often than configured.

Save Your Changes

1. Click **Apply**.

#### See Also

- [Order Preference Import and Export](https://help.salesforce.com/s/articleView?id=cc.b2c_order_preferences_import_export.htm&release=264.0.0&type=5 "Import and export some B2C Commerce order preferences.")
- [Limit Storefront Order Access](https://help.salesforce.com/s/articleView?id=cc.b2c_limit_storefront_order_access_settings.htm&release=264.0.0&type=5 "Unauthorized access to B2C Commerce storefront orders happens when someone accesses an order through a storefront session by using a different customer ID than the one that created it. This mismatch exposes the order's details to unauthorized users.")