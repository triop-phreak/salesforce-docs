---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 279f0cfaa0e824e71c8b674dd23dd8b494b1ad0efa7861bc160893f15b1ab120
title: Payment Processing for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_payment_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b10255266f7dda03b4a1c8b1ec8ec586e51ac18625255e1bba0fae23bfc62cee
description: To let Order Management execute payment authorizations, captures and issue refunds, integrate a payments component. You can view payment activity in the order payment summary for each order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payment Processing for Order Management

To let Order Management execute payment authorizations, captures and issue refunds, integrate a payments component. You can view payment activity in the order payment summary for each order.

You can control the sequence in which to apply refund amounts to payment methods. For example, if an order was partially paid with a gift card, you could refund to the gift card first, regardless of how the payment amounts were originally distributed.

For information about implementing payment sequencing, see [payment sequencing](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_sequencing.htm&release=264.0.0&type=5 "You can control the sequence in which to apply original funds or refund amounts to payment methods. For example, if an order is partially paid with a gift card, you can refund the gift card first, regardless of how the payment amounts were originally distributed. Or, if the order is modified between when different fulfillment groups are fulfilled, you can capture the partial payment amount from the gift card first in the case that a future order fulfillment is canceled, and preserve the full gift card amount.").

- **[Salesforce Payments for Order Management with B2B and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_impl_salesforce_payments.htm&release=264.0.0&type=5)**  
    For easy payment integration with Order Management, install Salesforce Payments, which is available on the core Salesforce platform. Salesforce Payment works with B2B and D2C Commerce only.
- **[Manually Configure a Payment Gateway for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_man_configure_payments.htm&release=264.0.0&type=5)**  
    If you don’t use Salesforce Payments or you’re using B2C Commerce, you can manually configure a payment gateway to view and manage payments in Order Management. Configure a gateway for each payment provider, for example, Stripe, PayPal, Adyen, or Cybersource. Payment packages are available on AppExchange for some vendors.
- **[Payment Methods for Order Management with B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_methods.htm&release=264.0.0&type=5)**  
    For B2C Commerce, the Order Management integration with Salesforce Payments supports credit cards, digital wallets, and non-card options, such as SEPA and iDEAL.
- **[Define an Alternative Payment Method for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_alt_payment_methods.htm&release=264.0.0&type=5)**  
    You can define a payment method other than a credit card or digital wallet.
- **[Set Up Payment Gateways with StoreIntegratedService](https://help.salesforce.com/s/articleView?id=commerce.om_impl_set_up_payment_gateways.htm&release=264.0.0&type=5)**  
    Order on Behalf Of can take payment for the order and use the Commerce Webstore Payment Token and Commerce Webstore Checkout Payments APIs. To let your store access these APIs, use the StoreIntegratedService entity to associate your WebStore with the Payment Gateway.
- **[Payment Sequencing](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_sequencing.htm&release=264.0.0&type=5)**  
    You can control the sequence in which to apply original funds or refund amounts to payment methods. For example, if an order is partially paid with a gift card, you can refund the gift card first, regardless of how the payment amounts were originally distributed. Or, if the order is modified between when different fulfillment groups are fulfilled, you can capture the partial payment amount from the gift card first in the case that a future order fulfillment is canceled, and preserve the full gift card amount.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")