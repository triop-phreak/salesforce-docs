---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5581180b053e7e514fe7f73ff445fd5e4e651bd80f671a50e66c44cdf8311b12
title: Link Salesforce Payments for B2C Commerce with Salesforce Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_link_salesforce_payments_with_som.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_link_salesforce_payments_with_som.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7894dcdf3e50b0c6ae89e9957c5d8676b62e5aee365961db0dfaa4cc6cbd46d8
description: To integrate your existing B2C Commerce merchant account with Salesforce Order Management, first link your B2C merchant account to a merchant account and a Payment Gateway record for Salesforce Payments on the core Salesforce platform. The same Stripe or PayPal account you established for your B2C merchant account gets linked to the new records on the core platform.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Link Salesforce Payments for B2C Commerce with Salesforce Order Management

To integrate your existing B2C Commerce merchant account with Salesforce Order Management, first link your B2C merchant account to a merchant account and a Payment Gateway record for Salesforce Payments on the core Salesforce platform. The same Stripe or PayPal account you established for your B2C merchant account gets linked to the new records on the core platform.

If your merchant accounts are linked to a Stripe account, Order Management can capture payments and issue refunds. If your merchant accounts are linked to a PayPal account, Order Management can only issue refunds.

To integrate the two products, a Payments license and an Order Management license are required. You can also use a Connected Commerce license.

To integrate Payments and Order Management:

1. Enable Salesforce Payments and Order Management on the same core Salesforce platform org.
2. From the Payments app on the Salesforce platform, follow the merchant account guided setup to add a merchant account that connects to an existing Stripe or PayPal account. This payment gateway account must be an account established for your B2C Commerce merchant account. Don’t create a new Stripe or PayPal account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The Stripe and PayPal accounts that you link the merchant account to must be an account established for Salesforce and not a standard account purchased through Stripe or PayPal.

After an order is placed, Order Management handles the post-purchase experience from order creation to fulfillment and delivery.