---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4121e5110f2a24c02587def9a1b519badd167862113296c6006179b581a0e299
title: Pay Now Payment Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_builder_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_builder_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a0a39581685b7523c615f9afc0960ca64a499a36fbf5118e02ccaaf50552610
description: When customers click a payment link, they are sent to a Pay Now payment page. This branded and customized page is where enter they enter payment information to complete a transaction. It's like an invoice or a statement of what's owed. The payment link type determines which page the customer sees. You can add the text on the page during payment link creation. You can also access these pages from the Pay Now store's Experience Builder Pages menu.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Pay Now Payment Pages

When customers click a payment link, they are sent to a Pay Now payment page. This branded and customized page is where enter they enter payment information to complete a transaction. It's like an invoice or a statement of what's owed. The payment link type determines which page the customer sees. You can add the text on the page during payment link creation. You can also access these pages from the Pay Now store's Experience Builder Pages menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- The Pay page, available if your org has only Payments or Payments and Commerce, shows the amount owed for the purchased items.
- The Checkout page, available only if your org has Payments and Commerce, lists the purchased products and creates an order for a completed transaction. Taxes are calculated based on the billing address. Shipping options are based on the shipping address. If you use the default Generate Payment Link flow to create a With Products link, it uses this page. The Checkout page also provides one-click checkout with passwordless login by default.

If your Pay Now site uses Omnichannel Inventory or a third-party inventory service, then orders placed using express payment options fail. Express payment options don’t support inventory checks.

An example of the Pay page.

![Pay page for Pay Now](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/paynow_predefined_amnt_page.png)

An example of the Checkout page.

![Checkout page for Pay Now](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/paynow_withproducts_page.png)

After completing a payment, a confirmation page is shown. You can customize the Payment Confirmation page in Experience Builder by editing its properties.

#### See Also

- [Set Up Pay Now as a Standalone Feature](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup.htm&language=en_US)
- [Set Up Pay Now with B2B and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup_comm_plus_sfp.htm&language=en_US)
- [Upgrade Pay Now](https://help.salesforce.com/s/articleView?id=commerce.pay_now_upgrade_payment_pages.htm&language=en_US)