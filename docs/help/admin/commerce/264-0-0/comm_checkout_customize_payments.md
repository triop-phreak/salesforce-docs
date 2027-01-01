---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78cfe1b2397f041837d84961380c3c3a89b5910aadb04fc979a5d1a30886782b
title: Customize the Payment Section of Checkout in a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_checkout_customize_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67301579e6b785edc2dac91c2b47b78f80fcf0d37e2ab6be668687c946cd687b
description: After you set up your payment service provider, use Experience Builder to customize how you collect payment and billing details from your customers during checkout in a B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Customize the Payment Section of Checkout in a Commerce Store

After you set up your payment service provider, use Experience Builder to customize how you collect payment and billing details from your customers during checkout in a B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, select the **Checkout** page.
4. In the payment section of your layout, add or customize a payment component.
    
    If you don’t see a payment component in your layout or your page is blank, drag the components onto your page. See [Design the Checkout Page in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_edit_checkout_sections_for_a_b2c_store.htm&release=264.0.0&type=5 "Use a preset layout and customize its components, or design a layout using sections and components to guide customers through the checkout process in a B2B store.")
    
    - If you have Salesforce Payments, use the Salesforce Payments component. In the component properties panel, enter a payment method set key, select whether to use manual capture, select whether to enable saved payments, and make other customizations as needed. If you have a B2B store, you can also choose to show a purchase order option.
    - If you have a third-party payment provider, use the Payment or Dual Payment component (B2B Commerce only). The Payment component includes a credit card option. The Dual Payment component includes both a credit card option and a purchase order option.
    - If you want your B2B store to accept only purchase orders, use the Purchase Order component.
5. (Optional) If you have Salesforce Payments and you want to provide digital wallet payment options, add the Express Checkout component. If your store uses Omnichannel Inventory or a third-party inventory service, then orders placed using express payment options fail. Express checkout payment options don’t support inventory checks.
    
    Express Checkout supports Apple Pay, Google Pay, PayPal, and Venmo. In the component properties panel, enter a payment method set key and make other customizations as needed. Express Checkout doesn’t support split shipping or subscriptions.
6. Add or customize the Billing Address component.
    
    The Payment component includes a Billing Address component by default.
7. (Optional) If you have Salesforce Payments, you can customize the Payment Processing page.
    
    If you offer a payment option that sends your customers to a third-party site during checkout, this page redirects them back to your store. Examples of third-party payment sites include Klarna, Afterpay, and Affirm.
8. Preview and publish your changes.

#### See Also

- [Salesforce Payments Setup](https://help.salesforce.com/s/articleView?id=commerce.payments_setup_intro.htm&language=en_US)
- [Set Up Salesforce Payments for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US)
- [Customize the Payment Section of Checkout in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&language=en_US)
- [Design the Checkout Page in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_edit_checkout_sections_for_a_b2c_store.htm&release=264.0.0&type=5 "Use a preset layout and customize its components, or design a layout using sections and components to guide customers through the checkout process in a B2B store.")