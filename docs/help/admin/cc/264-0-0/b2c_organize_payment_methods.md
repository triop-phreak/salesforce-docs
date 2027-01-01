---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61f697b7183861919e987359c07e6b76a050c17b037e4737eb15b496b32349dd
title: Organize Payment Methods for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_organize_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_organize_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18af8b89a4823ccce80e5317d400ff684c1f29951310219b15fb5ac759b88fe0
description: Arrange the sequence of payment methods to highlight preferred options to your shoppers on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. The payment methods available in your storefront depend on your payment provider, region, and currency configuration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Organize Payment Methods for B2C Commerce

Arrange the sequence of payment methods to highlight preferred options to your shoppers on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. The payment methods available in your storefront depend on your payment provider, region, and currency configuration.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
2. In the Installed Apps section, for Salesforce Payments, click **Manage**.
3. In the Merchant Account card, select a payment zone.
    
    The payment zone you select determines the available payment methods.
4. In the Checkout Payment Methods and Express Payment Methods cards, drag the items in the list into your preferred order.
    
    ![Drag the payment methods into your preferred order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_organize_payment_methods.png)
5. Repeat these steps for each payment zone.

#### See Also

- [Configure Payment Methods for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payment_methods.htm&release=264.0.0&type=5 "Configure payment methods for each payment zone based on your payment provider, region, and currency configuration. The checkout and express checkout payment methods that you configure appear on the checkout page in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.")