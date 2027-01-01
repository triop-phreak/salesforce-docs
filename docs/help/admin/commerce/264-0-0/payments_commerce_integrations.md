---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724450c596b53d3432a57c8f3008e91a2fba84e602951ba7e95e9782fd4261c8
title: Payments Processing for Commerce and Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_commerce_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_commerce_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3d3ca4cbedecfa42f1c9bfa4b1c5872af5beaa63a87a1d30045a958c7626cb3
description: Salesforce Payments provides payment processing for Salesforce B2B and D2C Commerce and Salesforce Order Management. When Payments is installed on the same Salesforce org as Commerce, Payments is responsible for tokenization and authorizations for payment methods, such as credit cards, digital wallets, and alternative payment methods for purchases. It also offers fraud protection with 3D Secure authentication. When installed on the same org as Salesforce Order Management, Order Management enables payment management of post-order tasks, such as returns and refunds. The integration also aids fulfillment work flows, where Order Management is responsible for capturing funds authorized at checkout.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Payments Processing for Commerce and Order Management

Salesforce Payments provides payment processing for Salesforce B2B and D2C Commerce and Salesforce Order Management. When Payments is installed on the same Salesforce org as Commerce, Payments is responsible for tokenization and authorizations for payment methods, such as credit cards, digital wallets, and alternative payment methods for purchases. It also offers fraud protection with 3D Secure authentication. When installed on the same org as Salesforce Order Management, Order Management enables payment management of post-order tasks, such as returns and refunds. The integration also aids fulfillment work flows, where Order Management is responsible for capturing funds authorized at checkout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_note.png)

Note A version of Salesforce Payments is also available with B2C Commerce.

- To set up Salesforce Payments, see [Salesforce Payments Setup](https://help.salesforce.com/s/articleView?id=commerce.payments_setup_intro.htm&language=en_US).
- To add Salesforce Payments as your payment service for a B2B or D2C store that uses the LWR template, see these resources:
    - [Checkout Solutions for a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_container.htm&language=en_US)
    - [Video: Get Started with Salesforce Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_setup_video.htm&language=en_US)

- To integrate Salesforce Payments with Order Management, install both apps on the same org, and [configure Order Management payment processing](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_processing.htm&type=5&language=en_US).
- To set up Payments for Salesforce B2C Commerce, see [Salesforce Payments for B2C Commerce.](https://help.salesforce.com/s/articleView?id=cc.b2c_salesforce_payments.htm&language=en_US)

When Salesforce Payments and Order Management are operating together, the functionality differs depending on the Commerce product.

- Salesforce B2B and D2C Commerce—Integrates Salesforce Payments with Order Management for payment tokenization, authorization, captures, and refunds with Stripe, Adyen, and PayPal accounts.
- Salesforce B2C Commerce—Integrates Stripe and PayPal accounts with Order Management. For Stripe accounts, you can capture payments and issue refunds. For PayPal accounts, you can only issue refunds.

#### See Also

- [Salesforce Payments Setup](https://help.salesforce.com/s/artivleView?id=commerce.payments_setup_intro.htm)
- [Customize Payments in Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&language=en_US)
- [Salesforce B2B Commerce and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_intro.htm&language=en_US)