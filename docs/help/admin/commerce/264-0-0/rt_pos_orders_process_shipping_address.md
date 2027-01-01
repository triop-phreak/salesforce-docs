---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b916ffb711f5160b0eac7f0e80c18aabebd4ad108aebc2ce740d0fe3bb9e9ee5
title: Set Default Shipping Addresses on POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_process_shipping_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_shipping_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ad8c7efd7e4fc8bd9f529ad4ca93674d150fd5fe9ae65d918cd32e5cd4f53d
description: Point of Sale allows merchants using NetSuite to set default addresses on the POS app. This can be done when adding a new shipping address in the cart for online products, signing up a customer, or updating a customer's profile address. When a shipping address is set as the default, it updates the customer's profile address both in the POS app and in NetSuite.
products:
  - Commerce
release: "264"
---
# Set Default Shipping Addresses on POS App

Point of Sale allows merchants using NetSuite to set default addresses on the POS app. This can be done when adding a new shipping address in the cart for online products, signing up a customer, or updating a customer's profile address. When a shipping address is set as the default, it updates the customer's profile address both in the POS app and in NetSuite.

- Modern POS App Build: 10.1.1 or greater
- Platform Support: iPhone & iPad
- Offline Support: No

## Save Default Shipping Address on Shipment Info

Allow store associates to save a customer's address as a default when setting their shipment address.

1. Go to **Apps** and edit an app config.
2. Go to **Modules** | **Cart**.
3. Enable the flag, Save Address as Default in User's Profile (SaveAddressAsDefault).
4. Save your changes.

## Save Default Shipping Address on Customer Signup

Allow store associates to save a customer's address as a default when they sign up or updating their profile.

1. Edit the Customer Signup and Customer Profile layouts.
2. Add a cell with a Cell Content as "Form Element".
3. Under Field Type, select "Checkbox."
4. Under Field, enter the JSON key for saving default addresses (e.g., "addressList\[0\].isDefaultShipping").
5. Under Placeholder Text, enter the text that will appear on the POS app.![The form element checkbox settings to enable a default shipping address to be saved on customer signup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_shipping_address_settings.png)

## POS Behavior

### Update Default Shipping Address on Cart

When an online product is added to the cart and a customer is logged in, their profile address automatically populates the shipping address. The store associate can enter a new address in the modal. There is also a toggle in the modal to save the new address as the default one.![The POS app shows the shipping address edit dialog with the save as default option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_shipping_address_pos_1.png)

### Update Default Shipping Address on Customer Signup

When a customer signs up on the POS app, the form includes a checkbox to save the entered address as the default.![The customer account creation form in the POS app shows the option to save a shipping address default.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_shipping_address_pos_2.png)

### Update Default Shipping Address on Customer Profile

When updating a customer's profile, the form includes a checkbox to save the entered address as the default.![The POS app shows the option to save a shipping address as the default in the update customer profile and address form.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_process_shipping_address_pos_3.png)