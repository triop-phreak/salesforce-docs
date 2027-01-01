---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a56939e5cad1293b1de7130807e50851a9e4f9ed4b65a19ea1c4621b64e8a8d
title: Deactivate a Payment Method for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_deactivate_payment_method.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_deactivate_payment_method.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f7595251bb0be16a8ad621d7bdbacd59c737fbdbd5c70e8ca8a9638864e5128
description: Disable payment methods from appearing in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Deactivate a Payment Method for B2C Commerce

Disable payment methods from appearing in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Ordering** | **Salesforce Payments**.
2. Click **Configure** and select the payment method you want to deactivate.
3. Click **Next**.
    
    When you deactivate Checkout on a site, shopper payment information doesn't migrate between B2C Commerce and Stripe or Adyen. Any payment account information that Stripe or Adyen stored before the site was deactivated isn't available or viewable in the registered shopper's account on the storefront.
4. Confirm and click **Deactivate**.
    
    You can't activate one checkout method and deactivate the other checkout method at the same time.
5. To reactivate a payment method, repeat the activation process.

#### See Also

- [Activate a Payment Method for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_activate_payment_method.htm&release=264.0.0&type=5 "Activate the payment methods you want to offer shoppers in your Storefront Reference Architecture (SFRA), Composable Storefront, or Storefront Next site. Offer Checkout, Express Checkout, or both.")