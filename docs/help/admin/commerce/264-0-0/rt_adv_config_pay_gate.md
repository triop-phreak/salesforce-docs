---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 820902ffd9889b6482fed19707e8dc755173a5d9fe66d9f0fc997ca7ca211b5a
title: Configure Payment Gateways
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_pay_gate.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeb91e3206329c789916591e2f518c175db11213df2091c538068926b7a7a714
description: Integrate payment gateways into Point of Sale to securely process customer transactions. Payment gateways authorize and settle payments, ensuring smooth and reliable financial operations. You can configure callback URLs for seamless payment gateway integrations. Compare payment providers and terminal payment gateway processors to find the best solution for your retail business.t
products:
  - Commerce
release: "264"
---
# Configure Payment Gateways

Integrate payment gateways into Point of Sale to securely process customer transactions. Payment gateways authorize and settle payments, ensuring smooth and reliable financial operations. You can configure callback URLs for seamless payment gateway integrations. Compare payment providers and terminal payment gateway processors to find the best solution for your retail business.t

- **[Merchant Configuration and API Integration Fields](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_merch_config.htm&release=264.0.0&type=5)**  
    Merchants in the CMS have key properties such as their name, locale, region, and currency support. Using Cloud configuration details, Point of Sale connects to the merchant's e-commerce platform. View the merchant's developer credentials, API keys, and related API usage details for efficient API management. You can also determine if the environment is active and if it's a store merchant.
- **[Configure a Payment Gateway](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&release=264.0.0&type=5)**  
    Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.
- **[Payment Providers: Feature Comparison Matrix](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_feature_comp.htm&release=264.0.0&type=5)**  
    Learn which payment providers, such as Adyen, Elavon, and Verifone, are supported in Point of Sale. Each payment processor provides unique support for omni-channel and POS implementations. Knowing which provider best suits your business needs helps you deliver exceptional customer experiences.
- **[Point of Sale eComm Integration Guide](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_integrate_guide.htm&release=264.0.0&type=5)**  
    Point of Sale offers native integration with leading e-commerce platforms, such as Demandware and Magento, to unify data and streamline operations.
- **[Terminal Payment Gateway Processor Matrix](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_payment_gateway_matrix.htm&release=264.0.0&type=5)**  
    Discover which processors are supported by each payment gateway in Point of Sale. Payment gateways, like Verifone Point, support specific processors, such as Fiserv. Knowing the supported processors for each gateway helps you to plan your payment processing strategy. You can optimize your retail operations by choosing the right combination.
- **[Payment Error Handling](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_error_handling.htm&release=264.0.0&type=5)**  
    An order failure with unknown payment statuses is critical. Point of Sale made enhancements addressing this issue by adding additional parameters and descriptive order statuses in the CMS reporting. Additionally, there is the abort option in the app's user interface to mark the payment status as unknown in case of communication failures between the app and the terminal. This enables you to verify and reconcile the transaction later depending on the order status in the CMS failed order report.
- **[Point of Sale Payments Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_faq.htm&release=264.0.0&type=5)**  
    Get answers to frequently-asked questions about payment transactions.