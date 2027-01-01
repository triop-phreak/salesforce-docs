---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c31ca63c7395ebe1b9bd0a19355b50a5e6ffa9066b7e90bf9e6e9ac4117f910
title: Connect to Finance Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_finance.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91159220e14278c056691463a7b1d9334a1f7f3a62f693261dc84196cdf2b47a
description: Integrate Point of Sale with finance systems to streamline financial operations and gain a unified view of your business. Connecting Point of Sale with your finance systems helps you manage payments from various sources, such as HiPay, Adyen, PayPal, and Square. By configuring your finance system for integration, you ensure accurate financial reporting and reconciliation.
products:
  - Commerce
release: "264"
---
# Connect to Finance Systems

Integrate Point of Sale with finance systems to streamline financial operations and gain a unified view of your business. Connecting Point of Sale with your finance systems helps you manage payments from various sources, such as HiPay, Adyen, PayPal, and Square. By configuring your finance system for integration, you ensure accurate financial reporting and reconciliation.

- **[Configure Your Finance System](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_configure.htm&release=264.0.0&type=5)**  
    Integrate Point of Sale CMS with your finance systems using the new payment gateway integration. You can now configure systems such as Synchrony and Nebraska Furniture Mart. Streamline your financial processes and gain better control over payment transactions. Accept payments seamlessly through your Point of Sale CMS.
- **[Set Up HiPay Hosted Page Payments](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_hipay.htm&release=264.0.0&type=5)**  
    HiPay allows Point of Sale to generate a hosted page or payment link where customers can pay securely. Learn how to implement this in CMS implementation and get details of the user flow in the POS app. By enabling HiPay, you provide a secure and trusted payment experience for your customers.
- **[Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5)**  
    The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.
- **[Set Up OAuth Payment Token for PayPal Here Devices and Square](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_paypal.htm&release=264.0.0&type=5)**  
    Discover the process of setting up an OAuth token for a Paypal Here device and Square for use in Point of Sale. For these card readers to work, after merchants have provided initial keys, the user needs to login to CMS and invoke the Paypal and Square buttons to generate a secure token that will be used for checkout.
- **[Maintain PCI Compliance with Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_pci_compliance.htm&release=264.0.0&type=5)**  
    Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information.
- **[Create a Finance Form Layout for Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_finance_form.htm&release=264.0.0&type=5)**  
    To maintain Payment Card Industry (PCI) compliance with Synchrony, add a finance tender form to your Point of Sale CMS.
- **[Add a Finance Tender Layout to a Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_tender_layout.htm&release=264.0.0&type=5)**  
    Assign a finance tender layout to an app configuration in Point of Sale CMS.