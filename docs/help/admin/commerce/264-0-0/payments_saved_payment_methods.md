---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45488c2be0603891574b8a966334861f3914af57800b94263b366a0b2788e3c
title: Let Customers Save and Manage Their Payment Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_saved_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_saved_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6843821087e14390e71c833d6938ab853defc00facbb8eac72c2baf03909ab92
description: Give registered customers the option to save their payment information for future transactions. Saving payment methods reduces a customer's checkout time because previously entered information is filled in. For B2B and D2C stores that use custom checkout, you must enable this feature manually. For D2C stores that use managed checkout and Pay Now stores, this feature is enabled by default. The option to save payment methods isnʼt supported for guest customers.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Let Customers Save and Manage Their Payment Methods

Give registered customers the option to save their payment information for future transactions. Saving payment methods reduces a customer's checkout time because previously entered information is filled in. For B2B and D2C stores that use custom checkout, you must enable this feature manually. For D2C stores that use managed checkout and Pay Now stores, this feature is enabled by default. The option to save payment methods isnʼt supported for guest customers.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_important.png)

Important These steps apply to the refreshed Commerce app introduced in Summer ’24. We encourage you to use the refreshed app. If you’re still using the previous app, now called the Commerce Storefront Console, see [B2B and D2C Commerce Using the Commerce Storefront Console](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/commerce_storefront_console_help_summer24.pdf). To switch to the refreshed app, see [Enable the Refreshed Commerce App](https://help.salesforce.com/articleView?id=commerce.comm_refreshed_app.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you begin, make sure you created a payment method set. For instructions, see [Set Up Salesforce Payments for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.payments_add_merch_acct.htm&language=en_US).

1. From the store home page, select the B2B or D2C store from the dropdown menu.
2. Click **Experience Builder**.
3. From the Pages dropdown list, select **Checkout**, and then select the Salesforce Payments component on the page to reveal the properties.
4. Select **Enable saved payments**.
5. For stores created before Summer ‘24, update the Saved Payment Methods component.
    1. From the Pages dropdown menu, select **Saved Payment Methods**.
    2. Remove the Saved Payment Method header, component, and Add button from the page layout.
    3. From the components list, select the Saved Payment Method component and place it on the page layout.
    4. Click the component to open the properties.
    5. Expand the header and select **Display header**.
    6. If it's not selected, select **Enabled saved payments**.
6. Publish the site.

When a registered customer checks out, the checkbox to save the payment method is now available.

![Checkbox to save a payment method](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/payments_checkbox_save_payment_methods.png)

From My Account, a registered customer can view, add, and delete their saved payment methods.

![Saved payments list in the account profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/view_saved_payments.png)

#### See Also

- [Salesforce Payments Setup](https://help.salesforce.com/s/artivleView?id=commerce.payments_setup_intro.htm)